import { Module } from '@nestjs/common';
import { TasksController } from './interfaces/http/tasks.controller';
import { TasksService } from '../tasks/application/tasks.service';

@Module({
  controllers: [TasksController],
  providers: [TasksService]
})
export class TasksModule {}
