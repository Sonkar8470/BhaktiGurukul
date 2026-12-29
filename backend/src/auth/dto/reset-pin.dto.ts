import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';

export class ResetPinDto {
  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{10}$/, { message: 'mobile must be exactly 10 digits' })
  mobile!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{6}$/, { message: 'otp must be exactly 6 digits' })
  otp!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{4,6}$/, { message: 'newPin must be 4 to 6 digits' })
  newPin!: string;
}
