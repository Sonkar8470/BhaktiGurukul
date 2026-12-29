import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsEmail,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  OptionalNotNull,
  Trim,
} from '../../common/decorators/validation.decorators';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { OrderStatus } from '../../common/enums/order-status.enum';

export class OrderItemDto {
  @IsUUID()
  product_id!: string;

  @IsInt()
  @Min(1)
  @Max(20)
  quantity!: number;
}

export class CreateOrderDto {
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(50)
  @ArrayUnique((item: OrderItemDto) => item?.product_id)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items!: OrderItemDto[];

  /** The total the visitor saw. Never saved, only compared with the real one. */
  @IsNumber()
  @Min(0)
  expected_total_inr!: number;

  @Trim()
  @IsString()
  @Length(1, 100)
  name!: string;

  @Trim()
  @IsEmail()
  @MaxLength(255)
  email!: string;

  @Trim()
  @Matches(/^\+?[\d\s()-]{7,20}$/, { message: 'phone is not valid' })
  @MaxLength(20)
  phone!: string;

  @Trim()
  @IsString()
  @Length(1, 500)
  address!: string;
}

export class UpdateOrderDto {
  @OptionalNotNull()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  admin_notes?: string | null;
}

export class OrderQueryDto extends PaginationDto {
  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;
}
