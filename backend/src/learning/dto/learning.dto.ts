import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDefined,
  IsEnum,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  IsAssetUrl,
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { ContentStatus } from '../../common/enums/content-status.enum';
import { Language } from '../../common/enums/language.enum';
import { LessonItemType } from '../../common/enums/lesson-item-type.enum';

export class TitleDto {
  @Trim()
  @IsString()
  @Length(1, 500)
  en!: string;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(500)
  hi?: string | null;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(500)
  mr?: string | null;
}

export class DescriptionDto {
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(5000)
  en?: string | null;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(5000)
  hi?: string | null;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(5000)
  mr?: string | null;
}

export class CreateStandardDto {
  @IsInt()
  @Min(1)
  @Max(12)
  number!: number;
}

export class UpdateStandardDto {
  @OptionalNotNull()
  @IsBoolean()
  is_active?: boolean;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DescriptionDto)
  description?: DescriptionDto | null;
}

class NodeFieldsDto {
  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => TitleDto)
  title!: TitleDto;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DescriptionDto)
  description?: DescriptionDto | null;

  @OptionalNotNull()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  /** Lessons only. */
  @OptionalNotNull()
  @IsBoolean()
  is_preview?: boolean;
}

export class CreateNodeDto extends NodeFieldsDto {
  /** Standard of a subject, subject of a chapter, or chapter of a lesson. */
  @IsUUID()
  parent_id!: string;
}

export class UpdateNodeDto extends PartialType(NodeFieldsDto, {
  skipNullProperties: false,
}) {}

export class OrderDto {
  @IsArray()
  @ArrayMaxSize(500)
  @ArrayUnique()
  @IsUUID(undefined, { each: true })
  ids!: string[];
}

export class CreateLessonItemDto {
  @IsEnum(LessonItemType)
  type!: LessonItemType;

  @IsEnum(Language)
  language!: Language;

  @Trim()
  @IsString()
  @Length(1, 500)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500000)
  body?: string | null;

  @IsOptional()
  @Trim()
  @IsAssetUrl()
  media_url?: string | null;
}

/** The language is fixed, because each language has its own order. */
export class UpdateLessonItemDto extends PartialType(CreateLessonItemDto, {
  skipNullProperties: false,
}) {}
