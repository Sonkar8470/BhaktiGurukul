import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class BootstrapSuperAdminDto {
  @IsEmail()
  email!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{10}$/, { message: 'mobile must be exactly 10 digits' })
  mobile!: string;

  @IsString()
  @IsNotEmpty()
  name!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{4}$/, { message: 'pin must be exactly 4 digits' })
  pin!: string;
}
