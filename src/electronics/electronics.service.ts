import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Electronic } from './electronic.entity';
import { CreateElectronicDto } from './dto/create-electronic.dto';
import { UpdateElectronicDto } from './dto/update-electronic.dto';

@Injectable()
export class ElectronicsService {
  constructor(
    @InjectRepository(Electronic)
    private readonly repo: Repository<Electronic>,
  ) {}

  findAll(userId: number): Promise<Electronic[]> {
    return this.repo.find({
      where: { userId },
      order: { purchaseDate: 'DESC' },
    });
  }

  async findOne(id: number, userId: number): Promise<Electronic> {
    const item = await this.repo.findOne({ where: { id, userId } });
    if (!item) throw new NotFoundException('전자제품을 찾을 수 없습니다.');
    return item;
  }

  async create(userId: number, dto: CreateElectronicDto): Promise<Electronic> {
    const item = this.repo.create({ ...dto, userId });
    return this.repo.save(item);
  }

  async update(id: number, userId: number, dto: UpdateElectronicDto): Promise<Electronic> {
    const item = await this.findOne(id, userId);
    Object.assign(item, dto);
    return this.repo.save(item);
  }

  async remove(id: number, userId: number): Promise<void> {
    const item = await this.findOne(id, userId);
    await this.repo.remove(item);
  }

  // 비로그인 데이터 일괄 마이그레이션
  async bulkCreate(userId: number, items: CreateElectronicDto[]): Promise<Electronic[]> {
    const entities = items.map((dto) => this.repo.create({ ...dto, userId }));
    return this.repo.save(entities);
  }
}
