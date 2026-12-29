import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import {
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { EnrolmentStatus } from '../../common/enums/enrolment-status.enum';

export class CreateEnrolmentDto {
  @OptionalNotNull()
  @IsUUID()
  course_id?: string;

  @OptionalNotNull()
  @IsString()
  @MaxLength(300)
  course_slug?: string;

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
}

export class UpdateEnrolmentDto {
  @OptionalNotNull()
  @IsEnum(EnrolmentStatus)
  status?: EnrolmentStatus;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  admin_notes?: string | null;
}

export class EnrolmentQueryDto extends PaginationDto {
  @IsOptional()
  @IsEnum(EnrolmentStatus)
  status?: EnrolmentStatus;
}
