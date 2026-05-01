import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';

export class LoginDto {
  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{10}$/, { message: 'mobile must be exactly 10 digits' })
  mobile!: string;

  @Transform(({ value }) => String(value ?? ''))
  @Matches(/^\d{4}$/, { message: 'pin must be exactly 4 digits' })
  pin!: string; 
}
