import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CarConsumable } from './car-consumable.entity';
import { CreateCarConsumableDto } from './dto/create-car-consumable.dto';
import { UpdateCarConsumableDto } from './dto/update-car-consumable.dto';

@Injectable()
export class CarConsumablesService {
  constructor(
    @InjectRepository(CarConsumable)
    private readonly repo: Repository<CarConsumable>,
  ) {}

  findAll(userId: number): Promise<CarConsumable[]> {
    return this.repo.find({
      where: { userId },
      order: { carName: 'ASC', category: 'ASC' },
    });
  }

  async findOne(id: number, userId: number): Promise<CarConsumable> {
    const item = await this.repo.findOne({ where: { id, userId } });
    if (!item) throw new NotFoundException('소모품 정보를 찾을 수 없습니다.');
    return item;
  }

  async create(userId: number, dto: CreateCarConsumableDto): Promise<CarConsumable> {
    const item = this.repo.create({ ...dto, userId });
    return this.repo.save(item);
  }

  async update(id: number, userId: number, dto: UpdateCarConsumableDto): Promise<CarConsumable> {
    const item = await this.findOne(id, userId);
    Object.assign(item, dto);
    return this.repo.save(item);
  }

  async remove(id: number, userId: number): Promise<void> {
    const item = await this.findOne(id, userId);
    await this.repo.remove(item);
  }

  // 비로그인 → 로그인 전환 시 로컬 데이터 일괄 마이그레이션
  async bulkCreate(userId: number, items: CreateCarConsumableDto[]): Promise<CarConsumable[]> {
    const entities = items.map((dto) => this.repo.create({ ...dto, userId }));
    return this.repo.save(entities);
  }
}
