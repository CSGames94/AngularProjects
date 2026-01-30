import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskData } from './new-task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Input({required: true}) userId!: string;
  @Output() close = new EventEmitter<void>();

  private taskService = inject(TasksService);

  taskTitle = '';
  taskSummary = '';
  taskDate = '';

  onCloseNewTask() { this.close.emit() }
  onCreateNewTask() {
    this.taskService.addTask({
      title: this.taskTitle, summary: this.taskSummary, date: this.taskDate
    }, this.userId)
    
    this.close.emit()
  }
}
