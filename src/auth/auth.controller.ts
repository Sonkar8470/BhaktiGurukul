import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  Res,
  Put,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { AUTH_LIMIT } from '../common/http/rate-limits';
import { CurrentUser } from './decorators/current-user.decorator';
import { AuthService } from './auth.service';
import { ChangePinDto } from './dto/change-pin.dto';
import { ForgotPinDto } from './dto/forgot-pin.dto';
import { LoginDto } from './dto/login.dto';
import { ResendEmailOtpDto } from './dto/resend-email-otp.dto';
import { ResetPinDto } from './dto/reset-pin.dto';
import { VerifyEmailOtpDto } from './dto/verify-email-otp.dto';
import { FullAccessGuard } from './guards/full-access.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  private get accessTokenCookieOptions() {
    return {
      httpOnly: true,
      secure: true,
      sameSite: 'none' as const,
      maxAge: 15 * 60 * 1000,
      path: '/',
    };
  }

  private get refreshTokenCookieOptions() {
    return {
      httpOnly: true,
      secure: true,
      sameSite: 'none' as const,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    };
  }

  private clearAuthCookies(response: Response) {
    const clearCookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: 'none' as const,
      path: '/',
    };
    response.clearCookie('access_token', clearCookieOptions);
    response.clearCookie('refresh_token', clearCookieOptions);
  }

  @Throttle(AUTH_LIMIT)
  @Post('login')
  login(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: LoginDto,
  ) {
    return this.authService.login(body, request).then((result) => {
      if (result.access_token) {
        response.cookie(
          'access_token',
          result.access_token,
          this.accessTokenCookieOptions,
        );
      } else {
        response.clearCookie('access_token', this.accessTokenCookieOptions);
      }

      if (result.refresh_token) {
        response.cookie(
          'refresh_token',
          result.refresh_token,
          this.refreshTokenCookieOptions,
        );
      } else {
        response.clearCookie('refresh_token', this.refreshTokenCookieOptions);
      }

      return result.response;
    });
  }

  @Throttle(AUTH_LIMIT)
  @Post('verify-email-otp')
  verifyEmailOtp(
    @Res({ passthrough: true }) response: Response,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: VerifyEmailOtpDto,
  ) {
    return this.authService.verifyEmailOtp(body).then((result) => {
      response.cookie(
        'access_token',
        result.access_token,
        this.accessTokenCookieOptions,
      );
      response.clearCookie('refresh_token', this.refreshTokenCookieOptions);
      return result.response;
    });
  }

  @Post('refresh')
  refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.authService
      .refresh(request.cookies?.refresh_token)
      .then((result) => {
        response.cookie(
          'access_token',
          result.access_token,
          this.accessTokenCookieOptions,
        );
        response.cookie(
          'refresh_token',
          result.refresh_token,
          this.refreshTokenCookieOptions,
        );
        return result.response;
      });
  }

  @Throttle(AUTH_LIMIT)
  @Post('resend-email-otp')
  resendEmailOtp(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: ResendEmailOtpDto,
  ) {
    return this.authService.resendEmailOtp(body);
  }

  @Throttle(AUTH_LIMIT)
  @Post('forgot-pin')
  forgotPin(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: ForgotPinDto,
  ) {
    return this.authService.forgotPin(body);
  }

  @Throttle(AUTH_LIMIT)
  @Post('reset-pin')
  resetPin(
    @Res({ passthrough: true }) response: Response,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: ResetPinDto,
  ) {
    this.clearAuthCookies(response);
    return this.authService.resetPin(body);
  }

  @UseGuards(JwtAuthGuard, FullAccessGuard)
  @Post('logout')
  logout(
    @CurrentUser() user: { sub: string },
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    this.clearAuthCookies(response);
    return this.authService.logout(user.sub, request.cookies?.refresh_token);
  }

  @UseGuards(JwtAuthGuard, FullAccessGuard)
  @Get('me')
  me(@CurrentUser() user: { sub: string }) {
    return this.authService.me(user.sub);
  }

  @Throttle(AUTH_LIMIT)
  @UseGuards(JwtAuthGuard)
  @Put('change-pin')
  changePin(
    @CurrentUser() user: { sub: string },
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: ChangePinDto,
  ) {
    return this.authService
      .changePin(user.sub, body, request)
      .then((result) => {
        response.cookie(
          'access_token',
          result.access_token,
          this.accessTokenCookieOptions,
        );
        response.cookie(
          'refresh_token',
          result.refresh_token,
          this.refreshTokenCookieOptions,
        );
        return result.response;
      });
  }

  @UseGuards(JwtAuthGuard, FullAccessGuard)
  @Get('sessions')
  sessions(@CurrentUser() user: { sub: string }) {
    return this.authService.listSessions(user.sub);
  }

  @UseGuards(JwtAuthGuard, FullAccessGuard)
  @Delete('sessions/:id')
  revokeSession(
    @CurrentUser() user: { sub: string },
    @Param('id', new ParseUUIDPipe()) sessionId: string,
  ) {
    return this.authService.revokeSession(user.sub, sessionId);
  }
}
