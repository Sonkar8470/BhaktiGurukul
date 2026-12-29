import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../common/enums/language.enum';
import { LessonItemType } from '../../common/enums/lesson-item-type.enum';
import { Lesson } from './lesson.entity';

@Entity({ name: 'lesson_items' })
export class LessonItem {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  lesson_id!: string;

  @ManyToOne(() => Lesson, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'lesson_id' })
  lesson!: Lesson;

  @Column({
    type: 'enum',
    enum: LessonItemType,
    enumName: 'lesson_item_type_enum',
  })
  type!: LessonItemType;

  /** Each language has its own item, so a Hindi video can differ from English. */
  @Column({ type: 'enum', enum: Language, enumName: 'language_enum' })
  language!: Language;

  @Column({ type: 'varchar', length: 500 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  body!: string | null;

  @Column({ type: 'text', nullable: true })
  media_url!: string | null;

  @Column({ type: 'int', default: 0 })
  sort_order!: number;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
