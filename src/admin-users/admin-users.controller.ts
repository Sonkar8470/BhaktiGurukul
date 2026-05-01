import {
  Body,
  Controller,
  Post,
  ValidationPipe,
} from '@nestjs/common';
import { AdminUsersService } from './admin-users.service';
import { BootstrapSuperAdminDto } from './dto/bootstrap-super-admin.dto';

@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  @Post('super_admin')
  // This endpoint is intentionally public for initial local/project bootstrap only.
  // Disable or protect it after the first production SUPER_ADMIN setup.
  bootstrapSuperAdmin(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: BootstrapSuperAdminDto,
  ) {
    return this.adminUsersService.bootstrapSuperAdmin(body);
  }
}
