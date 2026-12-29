import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import type { LocalizedText } from './localized-text';

@Entity({ name: 'standards' })
export class Standard {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  /** 1 for Standard 1, and so on. */
  @Column({ type: 'int', unique: true })
  number!: number;

  @Column({ type: 'jsonb', nullable: true })
  description!: Partial<LocalizedText> | null;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
