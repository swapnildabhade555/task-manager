import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  user:any={
    email:'',
    password:''
  }

  onSubmit(form:NgForm){
    if (form.valid) {
      alert(`Registered: ${JSON.stringify(this.user)}`);
      form.reset();
    }
  }
}
