import { Component } from '@angular/core';

@Component({
  selector: 'app-roles',
  imports: [],
  templateUrl: './roles.html',
  styleUrl: './roles.scss'
})
export class Roles {
  firstName: string = 'Angular Tutorial';
  angularVersion = 'Angular Version18'
  version: number = 18;
  isActive: boolean = false;
  currentDate: Date = new  Date()
}
