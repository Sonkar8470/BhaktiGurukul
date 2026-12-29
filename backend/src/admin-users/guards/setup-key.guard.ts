import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, timingSafeEqual } from 'crypto';
import type { Request } from 'express';

const MIN_KEY_LENGTH = 24;

@Injectable()
export class SetupKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const expected = this.config.get<string>('SETUP_KEY')?.trim() ?? '';
    const sent =
      context.switchToHttp().getRequest<Request>().get('x-setup-key') ?? '';

    if (expected.length < MIN_KEY_LENGTH || !isSame(expected, sent)) {
      throw new ForbiddenException('Admin setup is not allowed');
    }
    return true;
  }
}

function isSame(a: string, b: string) {
  const hash = (value: string) => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}
