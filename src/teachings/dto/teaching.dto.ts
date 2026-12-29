import { PartialType } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  IsAssetUrl,
  IsSlug,
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { ContentStatus } from '../../common/enums/content-status.enum';
import { TeachingType } from '../../common/enums/teaching-type.enum';

export class CreateTeachingDto {
  @OptionalNotNull()
  @IsString()
  @MaxLength(300)
  @IsSlug()
  slug?: string;

  @Trim()
  @IsString()
  @Length(1, 500)
  title!: string;

  @IsEnum(TeachingType)
  type!: TeachingType;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(20000)
  description?: string | null;

  @IsOptional()
  @IsAssetUrl()
  thumbnail_url?: string | null;

  @IsOptional()
  @IsAssetUrl()
  resource_url?: string | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100000)
  duration_minutes?: number | null;

  @OptionalNotNull()
  @IsBoolean()
  is_featured?: boolean;

  @OptionalNotNull()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  @OptionalNotNull()
  @IsInt()
  sort_order?: number;
}

export class UpdateTeachingDto extends PartialType(CreateTeachingDto, {
  skipNullProperties: false,
}) {}
