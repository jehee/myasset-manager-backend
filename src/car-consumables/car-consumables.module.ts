import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarConsumable } from './car-consumable.entity';
import { CarConsumablesService } from './car-consumables.service';
import { CarConsumablesController } from './car-consumables.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CarConsumable])],
  providers: [CarConsumablesService],
  controllers: [CarConsumablesController],
})
export class CarConsumablesModule {}
