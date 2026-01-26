import { Module } from '@nestjs/common';
import { PrismaModule } from './common/infrastructure/database/prisma/prisma.module';
import { TasksModule } from './tasks/tasks.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [PrismaModule, TasksModule, HealthModule],
})
export class AppModule {}
