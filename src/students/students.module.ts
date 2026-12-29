import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Guardian } from './entities/guardian.entity';
import { GuardianConsent } from './entities/guardian-consent.entity';
import { Student } from './entities/student.entity';

/** Tables only for now. The APIs come with the student registration step. */
@Module({
  imports: [TypeOrmModule.forFeature([Guardian, Student, GuardianConsent])],
})
export class StudentsModule {}
