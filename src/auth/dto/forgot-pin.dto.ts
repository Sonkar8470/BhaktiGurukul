import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';

export class ForgotPinDto {
  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{10}$/, { message: 'mobile must be exactly 10 digits' })
  mobile!: string;
}
