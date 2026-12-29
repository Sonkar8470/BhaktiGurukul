import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Chapter } from './entities/chapter.entity';
import { LessonItem } from './entities/lesson-item.entity';
import { Lesson } from './entities/lesson.entity';
import { Standard } from './entities/standard.entity';
import { Subject } from './entities/subject.entity';
import {
  AdminLearningController,
  LearningController,
} from './learning.controller';
import { LearningService } from './learning.service';
import { OutlineService } from './outline.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Standard, Subject, Chapter, Lesson, LessonItem]),
  ],
  controllers: [LearningController, AdminLearningController],
  providers: [LearningService, OutlineService],
})
export class LearningModule {}
