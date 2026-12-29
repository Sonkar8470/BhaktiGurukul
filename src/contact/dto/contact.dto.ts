import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class CreateContactDto {
  @Trim()
  @IsString()
  @Length(1, 100)
  name!: string;

  @Trim()
  @IsEmail()
  @MaxLength(255)
  email!: string;

  // The website form sends an empty string when phone is left blank.
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() || null : value,
  )
  @IsOptional()
  @Matches(/^\+?[\d\s()-]{7,20}$/, { message: 'phone is not valid' })
  @MaxLength(20)
  phone?: string | null;

  @Trim()
  @IsString()
  @Length(1, 200)
  subject!: string;

  @Trim()
  @IsString()
  @Length(1, 2000)
  message!: string;
}

export class UpdateContactDto {
  @OptionalNotNull()
  @IsBoolean()
  is_read?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  admin_notes?: string | null;
}

export class ContactQueryDto extends PaginationDto {
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    value === 'true' ? true : value === 'false' ? false : value,
  )
  @IsBoolean()
  unread_only?: boolean;
}
