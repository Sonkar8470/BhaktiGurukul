import {
  IsBoolean,
  IsDefined,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { OptionalNotNull } from '../../common/decorators/validation.decorators';

export class SettingKeyDto {
  @Matches(/^[a-z][a-z0-9_.-]{0,99}$/, {
    message: 'key may only have small letters, numbers, dots, _ and -',
  })
  key!: string;
}

export class SaveSettingDto {
  @IsDefined()
  @IsObject()
  value!: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string | null;

  @OptionalNotNull()
  @IsBoolean()
  is_public?: boolean;
}
