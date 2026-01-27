import { Component, INJECTOR, Input } from '@angular/core';
import { TaskComponent } from "./task/task.component";

import { dummyTasks } from '../dummy-tasks';
import { NewTaskComponent } from "./new-task/new-task.component";

import { NewTask } from './new-task/new-task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  dTasks = dummyTasks;

  @Input({ required: true }) userName!: string;
  @Input({ required: true }) selectedUserId!: string;

  isNewTaskVisible = false;

  get selectedUserTasks() {
    return this.dTasks.filter((task) => task.userId === this.selectedUserId);
  }

  onTaskComplete(id: string) {
    this.dTasks = this.dTasks.filter((task) => task.id !== id);
  }

  onStartNewTask() {
    this.isNewTaskVisible = true;
  }
  onCloseNewTask() {
    this.isNewTaskVisible = false;
  }

  onCreateNewTask(taskData: NewTask) {
    this.isNewTaskVisible = false;
    this.dTasks.push( { 
      id: 't' + this.dTasks.length + 1,
      userId: this.selectedUserId,
      title: taskData.title,
      dueDate: taskData.date,
      summary: taskData.summary
    })
  }
}
