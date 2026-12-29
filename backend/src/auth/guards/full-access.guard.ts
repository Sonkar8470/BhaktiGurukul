import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { AuthTokenPurpose } from '../auth-token-purpose.enum';

@Injectable()
export class FullAccessGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const purpose = request.user?.purpose as AuthTokenPurpose | undefined;

    if (purpose !== AuthTokenPurpose.FULL_ACCESS) {
      throw new ForbiddenException('Full access token required');
    }

    return true;
  }
}
