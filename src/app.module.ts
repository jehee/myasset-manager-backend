import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ElectronicsModule } from './electronics/electronics.module';
import { CarConsumablesModule } from './car-consumables/car-consumables.module';
import { User } from './users/user.entity';
import { Electronic } from './electronics/electronic.entity';
import { CarConsumable } from './car-consumables/car-consumable.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        database: config.get<string>('DB_NAME'),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASS'),
        entities: [User, Electronic, CarConsumable],
        synchronize: true, // 개발 환경 전용 — 운영 시 false로 변경
        ssl: false,
      }),
    }),
    AuthModule,
    UsersModule,
    ElectronicsModule,
    CarConsumablesModule,
  ],
})
export class AppModule {}
