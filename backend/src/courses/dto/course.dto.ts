import { PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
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

export class CreateCourseDto {
  @OptionalNotNull()
  @IsString()
  @MaxLength(300)
  @IsSlug()
  slug?: string;

  @Trim()
  @IsString()
  @Length(1, 500)
  title!: string;

  @Trim()
  @IsString()
  @Length(1, 20000)
  description!: string;

  @Trim()
  @IsString()
  @Length(1, 100)
  category!: string;

  @Trim()
  @IsString()
  @Length(1, 50)
  duration!: string;

  @OptionalNotNull()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'number' ? String(value) : value,
  )
  @Matches(/^\d{1,8}(\.\d{1,2})?$/, {
    message: 'price_inr must be an amount like 499 or 499.50',
  })
  price_inr?: string;

  @IsOptional()
  @IsAssetUrl()
  cover_image_url?: string | null;

  @OptionalNotNull()
  @IsBoolean()
  is_featured?: boolean;

  @OptionalNotNull()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  @OptionalNotNull()
  @IsInt()
  @Min(0)
  student_count?: number;

  @OptionalNotNull()
  @IsInt()
  sort_order?: number;
}

export class UpdateCourseDto extends PartialType(CreateCourseDto, {
  skipNullProperties: false,
}) {}
