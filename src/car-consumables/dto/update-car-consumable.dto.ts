import { PartialType } from '@nestjs/mapped-types';
import { CreateCarConsumableDto } from './create-car-consumable.dto';

export class UpdateCarConsumableDto extends PartialType(CreateCarConsumableDto) {}
