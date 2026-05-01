import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthTokenPurpose } from '../auth-token-purpose.enum';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user as {
      sub: string;
      email: string;
      mobile: string;
      role: string;
      purpose: AuthTokenPurpose;
    };
  },
);
