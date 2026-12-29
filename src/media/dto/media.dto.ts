import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { MediaFileType } from '../../common/enums/media-file-type.enum';

export class UploadMediaDto {
  @IsOptional()
  @IsString()
  @MaxLength(300)
  alt_text?: string;
}

export class MediaQueryDto extends PaginationDto {
  @IsOptional()
  @IsEnum(MediaFileType)
  file_type?: MediaFileType;
}
