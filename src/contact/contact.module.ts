import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  ContactController,
  AdminContactController,
} from './contact.controller';
import { ContactService } from './contact.service';
import { ContactSubmission } from './entities/contact-submission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ContactSubmission])],
  controllers: [ContactController, AdminContactController],
  providers: [ContactService],
})
export class ContactModule {}
