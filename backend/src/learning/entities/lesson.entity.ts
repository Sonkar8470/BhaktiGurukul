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
import { ContentStatus } from '../../common/enums/content-status.enum';
import type { LocalizedText } from './localized-text';
import { Chapter } from './chapter.entity';

@Entity({ name: 'lessons' })
export class Lesson {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  chapter_id!: string;

  @ManyToOne(() => Chapter, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'chapter_id' })
  chapter!: Chapter;

  @Column({ type: 'jsonb' })
  title!: LocalizedText;

  @Column({ type: 'jsonb', nullable: true })
  description!: Partial<LocalizedText> | null;

  /** Demo lesson that visitors can open without logging in. */
  @Column({ type: 'boolean', default: false })
  is_preview!: boolean;

  @Column({
    type: 'enum',
    enum: ContentStatus,
    enumName: 'content_status_enum',
    default: ContentStatus.DRAFT,
  })
  status!: ContentStatus;

  @Column({ type: 'int', default: 0 })
  sort_order!: number;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deleted_at!: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
