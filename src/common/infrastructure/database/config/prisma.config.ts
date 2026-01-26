import * as dotenv from 'dotenv';
import { join } from 'path';

dotenv.config({ path: join(__dirname, '../../../.env') });

export const prismaConfig = {
  databaseUrl:
    process.env.DATABASE_URL ||
    'postgresql://taskflow_user:taskflow_password@localhost:5432/taskflow',
};
