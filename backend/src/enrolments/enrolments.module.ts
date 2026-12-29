import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesModule } from '../courses/courses.module';
import {
  AdminEnrolmentsController,
  EnrolmentsController,
} from './enrolments.controller';
import { EnrolmentsService } from './enrolments.service';
import { EnrolmentRequest } from './entities/enrolment-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EnrolmentRequest]), CoursesModule],
  controllers: [EnrolmentsController, AdminEnrolmentsController],
  providers: [EnrolmentsService],
})
export class EnrolmentsModule {}
