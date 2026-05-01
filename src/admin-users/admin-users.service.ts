import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { AdminRole } from '../common/enums/admin-role.enum';
import { BootstrapSuperAdminDto } from './dto/bootstrap-super-admin.dto';
import { AdminUser } from './entities/admin-user.entity';

@Injectable()
export class AdminUsersService {
  constructor(
    @InjectRepository(AdminUser)
    private readonly adminUserRepository: Repository<AdminUser>,
  ) {}

  async bootstrapSuperAdmin(body: BootstrapSuperAdminDto) {
    const existingSuperAdmin = await this.adminUserRepository.exists({
      where: { role: AdminRole.SUPER_ADMIN },
    });

    if (existingSuperAdmin) {
      throw new ConflictException('Super admin already exists');
    }

    const pinHash = await bcrypt.hash(body.pin, 12);

    const createdUser = await this.adminUserRepository.save(
      this.adminUserRepository.create({
        email: body.email,
        mobile: body.mobile,
        name: body.name,
        // Transitional write to support existing NOT NULL DB column.
        password_hash: pinHash,
        pin_hash: pinHash,
        email_verified: false,
        must_change_pin: true,
        role: AdminRole.SUPER_ADMIN,
        is_active: true,
      }),
    );

    return {
      id: createdUser.id,
      email: createdUser.email,
      mobile: createdUser.mobile,
      name: createdUser.name,
      role: createdUser.role,
      email_verified: createdUser.email_verified,
      must_change_pin: createdUser.must_change_pin,
      is_active: createdUser.is_active,
      created_at: createdUser.created_at,
      updated_at: createdUser.updated_at,
    };
  }
}
