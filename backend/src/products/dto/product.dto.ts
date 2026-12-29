import { PartialType } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  IsAssetUrl,
  IsSlug,
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { ContentStatus } from '../../common/enums/content-status.enum';

const NumberToString = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'number' ? String(value) : value,
  );

/** Above zero: an order must always have something to pay. */
const IsPrice = () =>
  Matches(/^(?!0+(\.0+)?$)\d{1,8}(\.\d{1,2})?$/, {
    message: '$property must be an amount like 499 or 499.50',
  });

export class CreateProductDto {
  @OptionalNotNull()
  @IsString()
  @MaxLength(300)
  @IsSlug()
  slug?: string;

  @Trim()
  @IsString()
  @Length(1, 300)
  title!: string;

  @Trim()
  @IsString()
  @Length(1, 2000)
  description!: string;

  @Trim()
  @IsString()
  @Length(1, 100)
  category!: string;

  @NumberToString()
  @IsPrice()
  price_inr!: string;

  /** Price before a discount. null = not on sale. */
  @IsOptional()
  @NumberToString()
  @IsPrice()
  old_price_inr?: string | null;

  @IsOptional()
  @IsAssetUrl()
  cover_image_url?: string | null;

  @OptionalNotNull()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  @OptionalNotNull()
  @IsInt()
  sort_order?: number;
}

export class UpdateProductDto extends PartialType(CreateProductDto, {
  skipNullProperties: false,
}) {}
