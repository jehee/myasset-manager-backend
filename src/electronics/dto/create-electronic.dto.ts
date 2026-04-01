import { IsString, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateElectronicDto {
  @IsString()
  @IsNotEmpty({ message: '제품명을 입력하세요.' })
  name: string;

  @IsOptional()
  @IsString()
  serialNumber?: string;

  @IsOptional()
  @IsString()
  purchaseDate?: string;

  @IsOptional()
  @IsString()
  imagePath?: string;

  @IsOptional()
  @IsString()
  memo?: string;
}
