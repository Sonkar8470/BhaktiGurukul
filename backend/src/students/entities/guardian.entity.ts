import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../common/enums/language.enum';

/** One parent mobile number can have several children. */
@Entity({ name: 'guardians' })
export class Guardian {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  mobile!: string;

  @Column({ type: 'timestamptz', nullable: true })
  mobile_verified_at!: Date | null;

  /** Needed for the monthly progress report. */
  @Column({ type: 'varchar', length: 255, nullable: true })
  email!: string | null;

  @Column({
    type: 'enum',
    enum: Language,
    enumName: 'language_enum',
    default: Language.ENGLISH,
  })
  preferred_language!: Language;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
