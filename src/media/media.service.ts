import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { mkdir, rm, writeFile } from 'fs/promises';
import { join, resolve } from 'path';
import sharp from 'sharp';
import { Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { getUploadDir } from '../common/config/env';
import { ActivityAction } from '../common/enums/activity-action.enum';
import { MediaFileType } from '../common/enums/media-file-type.enum';
import { MediaQueryDto } from './dto/media.dto';
import { MediaFile } from './entities/media-file.entity';
import { detectFileKind } from './file-kind';

/**
 * Files are saved in UPLOAD_DIR and are public to anyone with the link.
 * Do not use this for lessons that need a login.
 */
@Injectable()
export class MediaService {
  constructor(
    @InjectRepository(MediaFile)
    private readonly media: Repository<MediaFile>,
    private readonly activity: ActivityLogService,
  ) {}

  async list({ page, limit, file_type }: MediaQueryDto) {
    const [items, total] = await this.media.findAndCount({
      where: file_type ? { file_type } : {},
      order: { created_at: 'DESC', id: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total, page, limit };
  }

  async upload(
    file: { buffer: Buffer; originalname: string } | undefined,
    altText: string | undefined,
    adminId: string,
  ) {
    if (!file) throw new BadRequestException('Please choose a file');
    // Browsers send the name as UTF-8, multer reads it as latin1.
    const filename = Buffer.from(file.originalname, 'latin1')
      .toString('utf8')
      .slice(-300);
    const kind = detectFileKind(file.buffer, filename);
    if (!kind) throw new BadRequestException('This file type is not allowed');

    let { mime, ext } = kind;
    let data = file.buffer;
    let width: number | null = null;
    let height: number | null = null;
    if (kind.type === MediaFileType.IMAGE) {
      ({ data, width, height } = await this.optimiseImage(file.buffer));
      mime = 'image/webp';
      ext = 'webp';
    }

    const storedName = `${randomUUID()}.${ext}`;
    const dir = resolve(getUploadDir());
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, storedName), data, { flag: 'wx' });

    try {
      const saved = await this.media.save(
        this.media.create({
          filename,
          stored_path: storedName,
          public_url: `/uploads/${storedName}`,
          mime_type: mime,
          file_type: kind.type,
          size_bytes: String(data.length),
          width,
          height,
          alt_text: altText?.trim() || null,
          uploaded_by_id: adminId,
        }),
      );
      await this.log(adminId, ActivityAction.CREATE, saved);
      return saved;
    } catch (error) {
      await rm(join(dir, storedName), { force: true });
      throw error;
    }
  }

  /** The file itself is deleted too, because it may be a child's photo. */
  async remove(id: string, adminId: string) {
    const item = await this.media.findOne({ where: { id } });
    if (!item) throw new NotFoundException('File not found');
    await rm(join(resolve(getUploadDir()), item.stored_path), { force: true });
    await this.media.softDelete(id);
    await this.log(adminId, ActivityAction.DELETE, item);
    return { id };
  }

  /** Re-saving also removes hidden photo data such as GPS location. */
  private async optimiseImage(buffer: Buffer) {
    try {
      const { data, info } = await sharp(buffer, { animated: true })
        .rotate()
        .resize({ width: 2000, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer({ resolveWithObject: true });
      return {
        data,
        width: info.width,
        height: info.pageHeight ?? info.height,
      };
    } catch {
      throw new BadRequestException('This image could not be read');
    }
  }

  private log(adminId: string, action: ActivityAction, item: MediaFile) {
    return this.activity.record({
      adminId,
      action,
      resourceType: 'media',
      resourceId: item.id,
      title: item.filename,
    });
  }
}
