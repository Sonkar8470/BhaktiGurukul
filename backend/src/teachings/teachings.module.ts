import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  TeachingsController,
  AdminTeachingsController,
} from './teachings.controller';
import { TeachingsService } from './teachings.service';
import { Teaching } from './entities/teaching.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Teaching])],
  controllers: [TeachingsController, AdminTeachingsController],
  providers: [TeachingsService],
})
export class TeachingsModule {}
