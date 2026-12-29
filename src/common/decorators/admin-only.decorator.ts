import { applyDecorators, UseGuards } from '@nestjs/common';
import { FullAccessGuard } from '../../auth/guards/full-access.guard';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { AdminRole } from '../enums/admin-role.enum';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from './roles.decorator';

/** Website content: every admin role. */
export const ContentAdmin = () =>
  adminRoute(AdminRole.SUPER_ADMIN, AdminRole.ADMIN, AdminRole.EDITOR);

/** People's personal details (enquiries, enrolments): not for editors. */
export const PersonalDataAdmin = () =>
  adminRoute(AdminRole.SUPER_ADMIN, AdminRole.ADMIN);

export const SuperAdminOnly = () => adminRoute(AdminRole.SUPER_ADMIN);

function adminRoute(...roles: AdminRole[]) {
  return applyDecorators(
    Roles(...roles),
    UseGuards(JwtAuthGuard, FullAccessGuard, RolesGuard),
  );
}
