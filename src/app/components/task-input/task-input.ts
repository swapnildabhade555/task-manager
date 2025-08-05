import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NoteManager } from '../note-manager/note-manager';
import { Login } from '../login/login';

@Component({
  selector: 'app-task-input',
  imports: [FormsModule, CommonModule,NoteManager,Login],
  templateUrl: './task-input.html',
  styleUrl: './task-input.css'
})
export class TaskInput {

  task: string = '';
  tasks: string[] = [];
  isDisabled: boolean = false;

  addTask(){
    const trimmed=this.task.trim();
    if(trimmed){
      this.tasks.push(trimmed);
      this.task = '';
    }
  }

  deleteTask(index: number){
    this.tasks.splice(index, 1);
  }
}
