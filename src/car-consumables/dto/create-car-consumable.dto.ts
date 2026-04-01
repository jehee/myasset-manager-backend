import { IsString, IsNotEmpty, IsOptional, IsInt, IsBoolean, Min } from 'class-validator';

export class CreateCarConsumableDto {
  @IsString()
  @IsNotEmpty({ message: '차량명을 입력하세요.' })
  carName: string;

  @IsString()
  @IsNotEmpty({ message: '카테고리를 입력하세요.' })
  category: string;

  @IsOptional()
  @IsString()
  customCategoryName?: string;

  @IsString()
  @IsNotEmpty({ message: '마지막 교체일을 입력하세요.' })
  lastReplacedDate: string;

  @IsInt()
  @Min(1)
  replacementCycleDays: number;

  @IsOptional()
  @IsString()
  memo?: string;

  @IsOptional()
  @IsBoolean()
  notificationEnabled?: boolean;

  @IsOptional()
  @IsInt()
  @Min(1)
  notificationDaysBefore?: number;
}
