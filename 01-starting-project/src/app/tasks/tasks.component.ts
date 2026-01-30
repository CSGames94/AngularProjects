import { Component, INJECTOR, Input } from '@angular/core';
import { TaskComponent } from "./task/task.component";

import { NewTaskComponent } from "./new-task/new-task.component";
import { TasksService } from './tasks.service';
import { TaskData } from './new-task/new-task.model';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({ required: true }) userName!: string;
  @Input({ required: true }) selectedUserId!: string;

  isNewTaskVisible = false;

  constructor(private taskService: TasksService) { }

  getSelectedUserTasks() {
    return this.taskService.getUserTasks(this.selectedUserId);
  }

  onTaskComplete(taskId: string) {
    this.taskService.deleteTask(taskId);
  }
  onStartNewTask() {
    this.isNewTaskVisible = true;
  }
  onCloseNewTask() {
    this.isNewTaskVisible = false;
  }

}
