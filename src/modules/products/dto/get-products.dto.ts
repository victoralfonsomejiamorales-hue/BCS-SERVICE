import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class GetProductsDto {
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  search?: string;
}
