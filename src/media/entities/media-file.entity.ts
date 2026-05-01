import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MediaFileType } from '../../common/enums/media-file-type.enum';
import { AdminUser } from '../../admin-users/entities/admin-user.entity';

@Entity({ name: 'media_files' })
export class MediaFile {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 300 })
  filename!: string;

  @Column({ type: 'text' })
  stored_path!: string;

  @Column({ type: 'text' })
  public_url!: string;

  @Column({ type: 'varchar', length: 100 })
  mime_type!: string;

  @Column({
    type: 'enum',
    enum: MediaFileType,
    enumName: 'media_file_type_enum',
  })
  file_type!: MediaFileType;

  @Column({ type: 'bigint' })
  size_bytes!: string;

  @Column({ type: 'int', nullable: true })
  width!: number | null;

  @Column({ type: 'int', nullable: true })
  height!: number | null;

  @Column({ type: 'varchar', length: 300, nullable: true })
  alt_text!: string | null;

  @Column({ type: 'uuid', nullable: true })
  uploaded_by_id!: string | null;

  @ManyToOne(() => AdminUser, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'uploaded_by_id' })
  uploaded_by!: AdminUser | null;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deleted_at!: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;
}
