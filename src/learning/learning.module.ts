import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Chapter } from './entities/chapter.entity';
import { Lesson } from './entities/lesson.entity';
import { LessonItem } from './entities/lesson-item.entity';
import { Standard } from './entities/standard.entity';
import { Subject } from './entities/subject.entity';

/** Tables only for now. The APIs come with the course builder step. */
@Module({
  imports: [
    TypeOrmModule.forFeature([Standard, Subject, Chapter, Lesson, LessonItem]),
  ],
})
export class LearningModule {}
