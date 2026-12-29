import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AdminUser } from '../../admin-users/entities/admin-user.entity';
import { LearningMode } from '../../common/enums/learning-mode.enum';
import { StudentStatus } from '../../common/enums/student-status.enum';
import { Standard } from '../../learning/entities/standard.entity';
import { Guardian } from './guardian.entity';

@Entity({ name: 'students' })
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  guardian_id!: string;

  @ManyToOne(() => Guardian, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'guardian_id' })
  guardian!: Guardian;

  @Column({ type: 'uuid' })
  standard_id!: string;

  @ManyToOne(() => Standard, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'standard_id' })
  standard!: Standard;

  @Column({ type: 'varchar', length: 100 })
  full_name!: string;

  @Column({ type: 'date' })
  date_of_birth!: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  gender!: string | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  school_name!: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  mobile!: string | null;

  @Column({ type: 'varchar', length: 100 })
  city!: string;

  @Column({ type: 'varchar', length: 100 })
  state!: string;

  @Column({
    type: 'enum',
    enum: LearningMode,
    enumName: 'learning_mode_enum',
  })
  learning_mode!: LearningMode;

  @Column({
    type: 'enum',
    enum: StudentStatus,
    enumName: 'student_status_enum',
    default: StudentStatus.PENDING,
  })
  status!: StudentStatus;

  @Column({ type: 'uuid', nullable: true })
  approved_by_id!: string | null;

  @ManyToOne(() => AdminUser, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'approved_by_id' })
  approved_by!: AdminUser | null;

  @Column({ type: 'timestamptz', nullable: true })
  approved_at!: Date | null;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deleted_at!: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
