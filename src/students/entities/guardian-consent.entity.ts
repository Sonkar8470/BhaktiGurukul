import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Guardian } from './guardian.entity';
import { Student } from './student.entity';

@Entity({ name: 'guardian_consents' })
export class GuardianConsent {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  guardian_id!: string;

  @ManyToOne(() => Guardian, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'guardian_id' })
  guardian!: Guardian;

  @Column({ type: 'uuid' })
  student_id!: string;

  @ManyToOne(() => Student, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'student_id' })
  student!: Student;

  /** What was agreed to: 'learning_account', 'photo_publication', and so on. */
  @Column({ type: 'varchar', length: 50 })
  purpose!: string;

  /** Version of the consent text that was shown. */
  @Column({ type: 'varchar', length: 50 })
  text_version!: string;

  @Column({ type: 'timestamptz' })
  granted_at!: Date;

  @Column({ type: 'timestamptz', nullable: true })
  withdrawn_at!: Date | null;

  @Column({ type: 'inet', nullable: true })
  ip_address!: string | null;

  @Column({ type: 'text', nullable: true })
  user_agent!: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;
}
