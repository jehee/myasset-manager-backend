import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Electronic } from './electronic.entity';
import { ElectronicsService } from './electronics.service';
import { ElectronicsController } from './electronics.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Electronic])],
  providers: [ElectronicsService],
  controllers: [ElectronicsController],
})
export class ElectronicsModule {}
