import {
  Controller, Get, Post, Put, Delete,
  Param, Body, UseGuards, Request, ParseIntPipe, HttpCode, HttpStatus,
} from '@nestjs/common';
import { ElectronicsService } from './electronics.service';
import { CreateElectronicDto } from './dto/create-electronic.dto';
import { UpdateElectronicDto } from './dto/update-electronic.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('electronics')
@UseGuards(JwtAuthGuard)
export class ElectronicsController {
  constructor(private readonly service: ElectronicsService) {}

  @Get()
  findAll(@Request() req) {
    return this.service.findAll(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.service.findOne(id, req.user.id);
  }

  @Post()
  create(@Body() dto: CreateElectronicDto, @Request() req) {
    return this.service.create(req.user.id, dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateElectronicDto,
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
  bulkMigrate(@Body() body: { items: CreateElectronicDto[] }, @Request() req) {
    return this.service.bulkCreate(req.user.id, body.items);
  }
}
