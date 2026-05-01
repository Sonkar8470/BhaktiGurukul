import {
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import type { Request } from 'express';
import { IsNull, Repository } from 'typeorm';
import { AdminSession } from '../admin-users/entities/admin-session.entity';
import { AdminUser } from '../admin-users/entities/admin-user.entity';
import { EmailService } from '../common/services/email.service';
import { AuthTokenPurpose } from './auth-token-purpose.enum';
import { ChangePinDto } from './dto/change-pin.dto';
import { ForgotPinDto } from './dto/forgot-pin.dto';
import { LoginDto } from './dto/login.dto';
import { ResendEmailOtpDto } from './dto/resend-email-otp.dto';
import { ResetPinDto } from './dto/reset-pin.dto';
import { VerifyEmailOtpDto } from './dto/verify-email-otp.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(AdminUser)
    private readonly adminUserRepository: Repository<AdminUser>,
    @InjectRepository(AdminSession)
    private readonly adminSessionRepository: Repository<AdminSession>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly emailService: EmailService,
  ) {}

  async login(body: LoginDto, request: Request) {
    const user = await this.adminUserRepository.findOne({
      where: { mobile: body.mobile },
    });

    if (!user || !user.is_active || !user.pin_hash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.locked_until && user.locked_until > new Date()) {
      throw new ForbiddenException('Account is temporarily locked');
    }

    if (user.locked_until && user.locked_until <= new Date()) {
      user.locked_until = null;
      user.failed_login_count = 0;
      await this.adminUserRepository.save(user);
    }

    const isPinValid = await bcrypt.compare(body.pin, user.pin_hash);

    if (!isPinValid) {
      await this.handleFailedLogin(user);
      throw new UnauthorizedException('Invalid credentials');
    }

    user.failed_login_count = 0;
    user.locked_until = null;

    if (!user.email_verified) {
      if (
        user.email_otp_last_sent_at &&
        Date.now() - user.email_otp_last_sent_at.getTime() < 60 * 1000
      ) {
        throw new ForbiddenException(
          'Please wait 60 seconds before requesting a new OTP',
        );
      }

      const otp = this.generateSixDigitOtp();
      user.email_otp_hash = await bcrypt.hash(otp, 12);
      user.email_otp_expires_at = new Date(Date.now() + 10 * 60 * 1000);
      user.email_otp_last_sent_at = new Date();
      await this.adminUserRepository.save(user);

      try {
        await this.emailService.sendOtpEmail(user.email, otp, user.name);
      } catch (error) {
        user.email_otp_hash = null;
        user.email_otp_expires_at = null;
        user.email_otp_last_sent_at = null;
        await this.adminUserRepository.save(user);

        if (error instanceof InternalServerErrorException) {
          throw error;
        }
        throw new InternalServerErrorException('Failed to send OTP email');
      }

      return {
        response: {
          requires_email_otp: true,
          must_change_pin: true,
          message: 'OTP sent to registered email',
        },
      };
    }

    if (user.must_change_pin) {
      const access_token = await this.generateAccessToken(
        user,
        AuthTokenPurpose.CHANGE_PIN_ONLY,
      );

      return {
        access_token,
        response: {
          must_change_pin: true,
          message: 'PIN change required',
        },
      };
    }

    const { access_token, refresh_token } = await this.createSessionAndTokens(
      user,
      request,
    );
    await this.adminUserRepository.save(user);

    return {
      access_token,
      refresh_token,
      response: {
        must_change_pin: false,
        message: 'Login successful',
      },
    };
  }

  async verifyEmailOtp(body: VerifyEmailOtpDto) {
    const user = await this.adminUserRepository.findOne({
      where: { mobile: body.mobile },
    });

    if (!user || !user.is_active || !user.email_otp_hash || !user.email_otp_expires_at) {
      throw new UnauthorizedException('Invalid OTP');
    }

    if (user.email_otp_expires_at <= new Date()) {
      throw new UnauthorizedException('OTP has expired');
    }

    const otpMatches = await bcrypt.compare(body.otp, user.email_otp_hash);

    if (!otpMatches) {
      throw new UnauthorizedException('Invalid OTP');
    }

    user.email_verified = true;
    user.email_otp_hash = null;
    user.email_otp_expires_at = null;
    user.email_otp_last_sent_at = null;
    await this.adminUserRepository.save(user);

    const access_token = await this.generateAccessToken(
      user,
      AuthTokenPurpose.CHANGE_PIN_ONLY,
    );

    return {
      access_token,
      response: {
        must_change_pin: true,
        message: 'Email verified. Please change your PIN.',
      },
    };
  }

  async refresh(refreshToken: string | undefined) {
    if (!refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    let payload: {
      sub: string;
      sessionId: string;
      token_type: 'refresh';
    };

    try {
      payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (payload.token_type !== 'refresh' || !payload.sessionId || !payload.sub) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const user = await this.adminUserRepository.findOne({ where: { id: payload.sub } });
    const session = await this.adminSessionRepository.findOne({
      where: { id: payload.sessionId },
    });

    if (
      !user ||
      !user.is_active ||
      user.must_change_pin ||
      !session ||
      session.admin_user_id !== user.id ||
      !!session.revoked_at ||
      session.expires_at <= new Date()
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const refreshTokenMatches = await bcrypt.compare(refreshToken, session.refresh_token_hash);

    if (!refreshTokenMatches) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const access_token = await this.generateAccessToken(
      user,
      AuthTokenPurpose.FULL_ACCESS,
    );
    const newRefreshToken = await this.generateRefreshToken(user.id, session.id);
    session.refresh_token_hash = await bcrypt.hash(newRefreshToken, 12);
    session.expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await this.adminSessionRepository.save(session);

    return {
      access_token,
      refresh_token: newRefreshToken,
      response: { message: 'Token refreshed successfully' },
    };
  }

  async resendEmailOtp(body: ResendEmailOtpDto) {
    const user = await this.adminUserRepository.findOne({
      where: { mobile: body.mobile, is_active: true },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.email_verified) {
      throw new BadRequestException('Email already verified');
    }

    this.enforceOtpCooldown(user);
    await this.issueAndSendOtp(user);

    return { message: 'OTP sent to registered email' };
  }

  async forgotPin(body: ForgotPinDto) {
    const user = await this.adminUserRepository.findOne({
      where: { mobile: body.mobile, is_active: true },
    });

    if (!user || !user.email) {
      throw new BadRequestException('Mobile number is not registered');
    }

    if (this.isOtpCooldownActive(user)) {
      throw new ForbiddenException(
        'Please wait 60 seconds before requesting a new OTP',
      );
    }

    await this.issueAndSendOtp(user);

    return { message: 'OTP sent to registered email' };
  }

  async resetPin(body: ResetPinDto) {
    const user = await this.adminUserRepository.findOne({
      where: { mobile: body.mobile, is_active: true },
    });

    if (!user || !user.email_otp_hash || !user.email_otp_expires_at) {
      throw new UnauthorizedException('Invalid OTP');
    }

    if (user.email_otp_expires_at <= new Date()) {
      throw new UnauthorizedException('OTP has expired');
    }

    const otpMatches = await bcrypt.compare(body.otp, user.email_otp_hash);

    if (!otpMatches) {
      throw new UnauthorizedException('Invalid OTP');
    }

    const newPinHash = await bcrypt.hash(body.newPin, 12);
    user.pin_hash = newPinHash;
    // Transitional write to support existing NOT NULL DB column.
    user.password_hash = newPinHash;
    user.must_change_pin = false;
    user.email_verified = true;
    this.clearOtpFields(user);

    await this.adminSessionRepository
      .createQueryBuilder()
      .update(AdminSession)
      .set({ revoked_at: new Date() })
      .where('admin_user_id = :userId', { userId: user.id })
      .andWhere('revoked_at IS NULL')
      .execute();

    await this.adminUserRepository.save(user);

    return { message: 'PIN reset successfully. Please login again.' };
  }

  async logout(userId: string, refreshToken: string | undefined) {
    if (refreshToken) {
      const payload = await this.tryVerifyRefreshToken(refreshToken);
      if (payload?.sub === userId && payload.sessionId) {
        await this.adminSessionRepository.update(payload.sessionId, {
          revoked_at: new Date(),
        });
      }
    }
    return { message: 'Logged out successfully' };
  }

  async me(userId: string) {
    const user = await this.adminUserRepository.findOne({ where: { id: userId } });

    if (!user || !user.is_active) {
      throw new UnauthorizedException('User not found');
    }

    return {
      id: user.id,
      email: user.email,
      mobile: user.mobile,
      name: user.name,
      role: user.role,
      avatar_url: user.avatar_url,
      email_verified: user.email_verified,
      must_change_pin: user.must_change_pin,
      failed_login_count: user.failed_login_count,
      locked_until: user.locked_until,
      is_active: user.is_active,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };
  }

  async changePin(userId: string, body: ChangePinDto, request: Request) {
    const user = await this.adminUserRepository.findOne({ where: { id: userId } });

    if (!user || !user.is_active || !user.pin_hash) {
      throw new UnauthorizedException('User not found');
    }

    if (body.oldPin === body.newPin) {
      throw new ForbiddenException('New PIN must be different from old PIN');
    }

    const isOldPinValid = await bcrypt.compare(body.oldPin, user.pin_hash);

    if (!isOldPinValid) {
      throw new UnauthorizedException('Old PIN is incorrect');
    }

    const newPinHash = await bcrypt.hash(body.newPin, 12);
    user.pin_hash = newPinHash;
    // Transitional write to support existing NOT NULL DB column.
    user.password_hash = newPinHash;
    user.must_change_pin = false;

    await this.adminSessionRepository
      .createQueryBuilder()
      .update(AdminSession)
      .set({ revoked_at: new Date() })
      .where('admin_user_id = :userId', { userId })
      .andWhere('revoked_at IS NULL')
      .execute();

    const { access_token, refresh_token } = await this.createSessionAndTokens(
      user,
      request,
    );
    await this.adminUserRepository.save(user);

    return {
      access_token,
      refresh_token,
      response: {
        must_change_pin: false,
        message: 'PIN changed successfully',
      },
    };
  }

  async listSessions(userId: string) {
    const sessions = await this.adminSessionRepository.find({
      where: { admin_user_id: userId, revoked_at: IsNull() },
      order: { created_at: 'DESC' },
    });
    const now = new Date();

    return {
      sessions: sessions
        .filter((session) => session.expires_at > now)
        .map((session) => ({
          id: session.id,
          user_agent: session.user_agent,
          ip_address: session.ip_address,
          device_name: session.device_name,
          expires_at: session.expires_at,
          created_at: session.created_at,
          updated_at: session.updated_at,
        })),
    };
  }

  async revokeSession(userId: string, sessionId: string) {
    const session = await this.adminSessionRepository.findOne({
      where: { id: sessionId },
    });

    if (!session || session.admin_user_id !== userId) {
      throw new UnauthorizedException('Session not found');
    }

    if (!session.revoked_at) {
      session.revoked_at = new Date();
      await this.adminSessionRepository.save(session);
    }

    return { message: 'Session revoked successfully' };
  }

  private async handleFailedLogin(user: AdminUser) {
    const nextFailedCount = user.failed_login_count + 1;
    user.failed_login_count = nextFailedCount;

    if (nextFailedCount >= 5) {
      user.locked_until = new Date(Date.now() + 15 * 60 * 1000);
    }

    await this.adminUserRepository.save(user);
  }

  private async createSessionAndTokens(user: AdminUser, request: Request) {
    const session = this.adminSessionRepository.create({
      admin_user_id: user.id,
      refresh_token_hash: '',
      user_agent: request.get('user-agent') ?? null,
      ip_address: this.extractIpAddress(request),
      device_name: request.get('x-device-name') ?? null,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      revoked_at: null,
    });
    const savedSession = await this.adminSessionRepository.save(session);

    const access_token = await this.generateAccessToken(
      user,
      AuthTokenPurpose.FULL_ACCESS,
    );
    const refresh_token = await this.generateRefreshToken(user.id, savedSession.id);
    savedSession.refresh_token_hash = await bcrypt.hash(refresh_token, 12);
    await this.adminSessionRepository.save(savedSession);

    return { access_token, refresh_token };
  }

  private async generateRefreshToken(userId: string, sessionId: string) {
    const refresh_token = await this.jwtService.signAsync(
      {
        sub: userId,
        sessionId,
        token_type: 'refresh',
      },
      { expiresIn: '7d' },
    );
    return refresh_token;
  }

  private generateAccessToken(user: AdminUser, purpose: AuthTokenPurpose) {
    return this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        purpose,
      },
      { expiresIn: '15m' },
    );
  }

  private generateSixDigitOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  private isOtpCooldownActive(user: AdminUser) {
    return !!(
      user.email_otp_last_sent_at &&
      Date.now() - user.email_otp_last_sent_at.getTime() < 60 * 1000
    );
  }

  private enforceOtpCooldown(user: AdminUser) {
    if (this.isOtpCooldownActive(user)) {
      throw new ForbiddenException(
        'Please wait 60 seconds before requesting a new OTP',
      );
    }
  }

  private clearOtpFields(user: AdminUser) {
    user.email_otp_hash = null;
    user.email_otp_expires_at = null;
    user.email_otp_last_sent_at = null;
  }

  private async issueAndSendOtp(user: AdminUser) {
    const otp = this.generateSixDigitOtp();
    user.email_otp_hash = await bcrypt.hash(otp, 12);
    user.email_otp_expires_at = new Date(Date.now() + 10 * 60 * 1000);
    user.email_otp_last_sent_at = new Date();
    await this.adminUserRepository.save(user);

    try {
      await this.emailService.sendOtpEmail(user.email, otp, user.name);
    } catch (error) {
      this.clearOtpFields(user);
      await this.adminUserRepository.save(user);

      if (error instanceof InternalServerErrorException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to send OTP email');
    }
  }

  private extractIpAddress(request: Request) {
    const forwardedFor = request.headers['x-forwarded-for'];
    if (typeof forwardedFor === 'string') {
      return forwardedFor.split(',')[0]?.trim() || null;
    }
    return request.ip ?? null;
  }

  private async tryVerifyRefreshToken(refreshToken: string) {
    try {
      return await this.jwtService.verifyAsync<{
        sub: string;
        sessionId: string;
        token_type: 'refresh';
      }>(refreshToken, {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
      });
    } catch {
      return null;
    }
  }
}
