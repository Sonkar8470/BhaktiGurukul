import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ActivityAction } from '../../common/enums/activity-action.enum';
import { AdminUser } from '../../admin-users/entities/admin-user.entity';

@Entity({ name: 'admin_activity_logs' })
export class AdminActivityLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid', nullable: true })
  admin_user_id!: string | null;

  @ManyToOne(() => AdminUser, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'admin_user_id' })
  admin_user!: AdminUser | null;

  @Column({
    type: 'enum',
    enum: ActivityAction,
    enumName: 'activity_action_enum',
  })
  action!: ActivityAction;

  @Column({ type: 'varchar', length: 100 })
  resource_type!: string;

  @Column({ type: 'uuid', nullable: true })
  resource_id!: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  resource_title!: string | null;

  @Column({ type: 'jsonb', default: () => "'{}'" })
  metadata!: Record<string, unknown>;

  @Column({ type: 'inet', nullable: true })
  ip_address!: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;
}
