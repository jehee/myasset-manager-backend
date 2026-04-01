import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity('car_consumables')
export class CarConsumable {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (u) => u.carConsumables, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @Column({ name: 'car_name' })
  carName: string;

  @Column()
  category: string;

  @Column({ name: 'custom_category_name', nullable: true })
  customCategoryName: string;

  @Column({ name: 'last_replaced_date' })
  lastReplacedDate: string;

  @Column({ name: 'replacement_cycle_days' })
  replacementCycleDays: number;

  @Column({ nullable: true })
  memo: string;

  @Column({ name: 'notification_enabled', default: true })
  notificationEnabled: boolean;

  @Column({ name: 'notification_days_before', default: 7 })
  notificationDaysBefore: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
