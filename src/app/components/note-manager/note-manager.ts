import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-note-manager',
  imports: [FormsModule, CommonModule],
  templateUrl: './note-manager.html',
  styleUrl: './note-manager.css'
})
export class NoteManager {

  note:string='';
  notes:string[]=[];

  addNotes(){
    const notestrim= this.note.trim()
    console.log(notestrim);
    if(notestrim){
      this.notes.push(notestrim)
      this.note='';
    }
    
  }

}
