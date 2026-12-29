import { PartialType } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsISO8601,
  IsOptional,
  IsString,
  IsUrl,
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
import { PaginationDto } from '../../common/dto/pagination.dto';
import { EventStatus } from '../../common/enums/event-status.enum';

export class CreateEventDto {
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
  @Length(1, 50)
  event_type!: string;

  @IsISO8601({ strict: true })
  start_date!: string;

  @IsOptional()
  @IsISO8601({ strict: true })
  end_date?: string | null;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(500)
  location?: string | null;

  @IsOptional()
  @IsAssetUrl()
  cover_image_url?: string | null;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(1000000)
  capacity?: number | null;

  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  registration_link?: string | null;

  @OptionalNotNull()
  @IsEnum(EventStatus)
  status?: EventStatus;
}

export class UpdateEventDto extends PartialType(CreateEventDto, {
  skipNullProperties: false,
}) {}

export class EventQueryDto extends PaginationDto {
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;
}
