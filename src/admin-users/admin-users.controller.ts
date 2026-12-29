import {
  Body,
  Controller,
  Post,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AUTH_LIMIT } from '../common/http/rate-limits';
import { AdminUsersService } from './admin-users.service';
import { BootstrapSuperAdminDto } from './dto/bootstrap-super-admin.dto';
import { SetupKeyGuard } from './guards/setup-key.guard';

@Controller('admin/users')
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  // Creates the first admin. Needs the x-setup-key header; remove SETUP_KEY
  // from the server afterwards to switch this route off.
  @Throttle(AUTH_LIMIT)
  @UseGuards(SetupKeyGuard)
  @Post('super_admin')
  bootstrapSuperAdmin(
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    body: BootstrapSuperAdminDto,
  ) {
    return this.adminUsersService.bootstrapSuperAdmin(body);
  }
}
