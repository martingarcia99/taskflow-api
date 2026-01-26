import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from '../interfaces/http/dto/create-task-dto';
import { UpdateTaskDto } from '../interfaces/http/dto/update-task-dto';

export interface User {
    name: string;
    age: number;
}

@Injectable()
export class TasksService {

    private tasks: any[] = [];

    getTasks() {
        return this.tasks;
    }

    getTask(id: number) {
        const taskFound = this.tasks.find(task => task.id === id);

        if( !taskFound ) {
            return new NotFoundException('Task with id ' + id + ' not found');
        }

        return taskFound;
    }

    createTask(task: CreateTaskDto) {
        this.tasks.push({
            ...task,
            id: this.tasks.length + 1,
        });
        return task;
    }

    updateTask(task: UpdateTaskDto) {
        
    }
}
