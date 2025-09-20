import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './roles.html',
  styleUrl: './roles.scss'
})
export class Roles {
  firstName: string = 'Angular Tutorial';
  angularVersion = 'Angular Version18'
  version: number = 18;
  isActive: boolean = false;
  currentDate: Date = new  Date()
  inputType: string = "button"
  selectedState: string = '';

  // Event Binding
  showWelcomeAlert (){
    alert("Welcome to Angular 18 Tutorial")
  }
  showMessage (message: string){
    alert(message)
  }


}
