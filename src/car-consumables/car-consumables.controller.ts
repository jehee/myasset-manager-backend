import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards, Request, ParseIntPipe, HttpCode, HttpStatus,
} from '@nestjs/common';
import { CarConsumablesService } from './car-consumables.service';
import { CreateCarConsumableDto } from './dto/create-car-consumable.dto';
import { UpdateCarConsumableDto } from './dto/update-car-consumable.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('car-consumables')
@UseGuards(JwtAuthGuard)
export class CarConsumablesController {
  constructor(private readonly service: CarConsumablesService) {}

  @Get()
  findAll(@Request() req) {
    return this.service.findAll(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.findOne(id, req.user.id);
  }

  @Post()
  create(@Body() dto: CreateCarConsumableDto, @Request() req) {
    return this.service.create(req.user.id, dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCarConsumableDto,
    @Request() req,
  ) {
    return this.service.update(id, req.user.id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.remove(id, req.user.id);
  }

  // 비로그인 → 로그인 전환 시 로컬 데이터 일괄 업로드
  @Post('migrate')
  bulkMigrate(@Body() body: { items: CreateCarConsumableDto[] }, @Request() req) {
    return this.service.bulkCreate(req.user.id, body.items);
  }
}
