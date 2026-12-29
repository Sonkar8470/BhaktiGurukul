import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';

export class LoginDto {
  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{10}$/, { message: 'mobile must be exactly 10 digits' })
  mobile!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{4,6}$/, { message: 'pin must be 4 to 6 digits' })
  pin!: string;
}
