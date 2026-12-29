import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { AuthTokenPurpose } from '../auth-token-purpose.enum';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => request?.cookies?.access_token ?? null,
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  validate(payload: {
    sub?: string;
    email?: string;
    mobile?: string;
    role?: string;
    purpose?: AuthTokenPurpose;
  }) {
    if (
      !payload?.sub ||
      !payload?.email ||
      !payload?.mobile ||
      !payload?.role ||
      !payload?.purpose
    ) {
      throw new UnauthorizedException('Invalid token payload');
    }

    return {
      sub: payload.sub,
      email: payload.email,
      mobile: payload.mobile,
      role: payload.role,
      purpose: payload.purpose,
    };
  }
}
