import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Roles } from '../roles/roles';
import { Designation } from '../designation/designation';

@Component({
  selector: 'app-master',
  imports: [Designation,Roles,CommonModule],
  templateUrl: './master.html',
  styleUrl: './master.scss'
})
export class Master {
  currentComponent: string = "Roles";

  changeTab(tabName:string){
    this.currentComponent = tabName;
  }

}
