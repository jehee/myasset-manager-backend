import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Electronic } from '../electronics/electronic.entity';
import { CarConsumable } from '../car-consumables/car-consumable.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  displayName: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Electronic, (e) => e.user)
  electronics: Electronic[];

  @OneToMany(() => CarConsumable, (c) => c.user)
  carConsumables: CarConsumable[];
}
