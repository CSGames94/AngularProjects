import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { NewTask } from './new-task.model';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<NewTask>();

  taskTitle = '';
  taskSummary = '';
  taskDate = '';

  onCloseNewTask() { this.close.emit() }
  
  onCreateNewTask() {
    this.add.emit(new NewTask(this.taskTitle, this.taskSummary, this.taskDate))
  }
}
