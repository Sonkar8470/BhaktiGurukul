import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsDefined,
  IsEnum,
  IsISO8601,
  IsObject,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import {
  IsAssetUrl,
  IsSlug,
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { ContentStatus } from '../../common/enums/content-status.enum';

export class BlogContentDto {
  @IsString()
  @MaxLength(500000)
  html!: string;
}

export class CreateBlogDto {
  @OptionalNotNull()
  @IsString()
  @MaxLength(300)
  @IsSlug()
  slug?: string;

  @Trim()
  @IsString()
  @Length(1, 500)
  title!: string;

  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => BlogContentDto)
  content!: BlogContentDto;

  @Trim()
  @IsString()
  @Length(1, 100)
  category!: string;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(1000)
  excerpt?: string | null;

  @IsOptional()
  @IsAssetUrl()
  cover_image_url?: string | null;

  @OptionalNotNull()
  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @Length(1, 50, { each: true })
  tags?: string[];

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(60)
  meta_title?: string | null;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(160)
  meta_description?: string | null;

  @OptionalNotNull()
  @Trim()
  @IsString()
  @Length(1, 100)
  author_name?: string;

  @OptionalNotNull()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  @IsOptional()
  @IsISO8601({ strict: true })
  published_at?: string | null;
}

export class UpdateBlogDto extends PartialType(CreateBlogDto, {
  skipNullProperties: false,
}) {}
