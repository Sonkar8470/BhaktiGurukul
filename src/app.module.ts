import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AdminUsersModule } from './admin-users/admin-users.module';
import { BlogsModule } from './blogs/blogs.module';
import { CoursesModule } from './courses/courses.module';
import { EnrolmentsModule } from './enrolments/enrolments.module';
import { EventsModule } from './events/events.module';
import { TeachingsModule } from './teachings/teachings.module';
import { MediaModule } from './media/media.module';
import { ContactModule } from './contact/contact.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { SettingsModule } from './settings/settings.module';
import { CommonModule } from './common/common.module';

@Module({
  imports: [AuthModule, AdminUsersModule, BlogsModule, CoursesModule, EnrolmentsModule, EventsModule, TeachingsModule, MediaModule, ContactModule, DashboardModule, SettingsModule, CommonModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
