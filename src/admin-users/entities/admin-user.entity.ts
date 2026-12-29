import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AdminRole } from '../../common/enums/admin-role.enum';

@Entity({ name: 'admin_users' })
export class AdminUser {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  // Deprecated: replaced by pin_hash
  @Column({ type: 'varchar', length: 255 })
  password_hash!: string;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ type: 'varchar', length: 20, unique: true, nullable: true })
  mobile!: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  pin_hash!: string | null;

  @Column({ type: 'boolean', default: false })
  email_verified!: boolean;

  @Column({ type: 'boolean', default: true })
  must_change_pin!: boolean;

  @Column({ type: 'text', nullable: true })
  email_otp_hash!: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  email_otp_expires_at!: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  email_otp_last_sent_at!: Date | null;

  @Column({ type: 'int', default: 0 })
  email_otp_attempts!: number;

  @Column({ type: 'timestamptz', nullable: true })
  email_otp_locked_until!: Date | null;

  @Column({
    type: 'enum',
    enum: AdminRole,
    enumName: 'admin_role_enum',
    default: AdminRole.ADMIN,
  })
  role!: AdminRole;

  @Column({ type: 'text', nullable: true })
  avatar_url!: string | null;

  @Column({ type: 'int', default: 0 })
  failed_login_count!: number;

  @Column({ type: 'timestamptz', nullable: true })
  locked_until!: Date | null;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
