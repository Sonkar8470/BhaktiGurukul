import { IsString, Matches } from 'class-validator';

export class ChangePinDto {
  @IsString()
  @Matches(/^\d{4,6}$/, { message: 'oldPin must be 4 to 6 digits' })
  oldPin!: string;

  @IsString()
  @Matches(/^\d{4,6}$/, { message: 'newPin must be 4 to 6 digits' })
  newPin!: string;
}
