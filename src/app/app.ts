import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { TaskInput } from './components/task-input/task-input';
import { RegisterComponent } from './components/register/register.component';

@Component({
  selector: 'app-root',
  imports: [ Header, TaskInput ,RegisterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task-tracker');
}
