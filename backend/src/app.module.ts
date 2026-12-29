import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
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
import { ActivityLogModule } from './common/activity/activity-log.module';
import { CommonModule } from './common/common.module';
import { getDbSsl } from './common/config/env';
import { DEFAULT_LIMIT } from './common/http/rate-limits';
import { LearningModule } from './learning/learning.module';
import { StudentsModule } from './students/students.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USER'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        autoLoadEntities: true,
        synchronize: false,
        logging: false,
        ssl: getDbSsl(),
      }),
    }),
    ThrottlerModule.forRoot([DEFAULT_LIMIT]),
    ActivityLogModule,
    AuthModule,
    AdminUsersModule,
    BlogsModule,
    CoursesModule,
    EnrolmentsModule,
    EventsModule,
    TeachingsModule,
    MediaModule,
    ContactModule,
    DashboardModule,
    SettingsModule,
    CommonModule,
    LearningModule,
    StudentsModule,
    ProductsModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService, { provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
