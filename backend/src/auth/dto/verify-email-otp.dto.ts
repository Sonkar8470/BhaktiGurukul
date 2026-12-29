import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';

export class VerifyEmailOtpDto {
  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{10}$/, { message: 'mobile must be exactly 10 digits' })
  mobile!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{6}$/, { message: 'otp must be exactly 6 digits' })
  otp!: string;
}
