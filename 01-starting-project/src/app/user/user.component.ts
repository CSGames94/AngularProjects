import { Component, Input, Output, EventEmitter } from '@angular/core';

interface User {
  id: string;
  avatar: string;
  name: string;
}

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  @Input({ required: true }) user!: User;

  @Output() select = new EventEmitter();

  get getId() { return this.user.id; }
  get getAvatar() { return "assets/users/" + this.user.avatar; }
  get getName() { return this.user.name; }

  onSelectedUser() { this.select.emit(this.user.id); }
}
