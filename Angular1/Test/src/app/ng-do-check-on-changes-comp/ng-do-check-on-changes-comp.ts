import { Component } from '@angular/core';
import {ChildComponent } from './ngDoCheckOnChangeschild'

@Component({
  selector: 'app-ng-do-check-on-changes-comp',
  imports: [ChildComponent],
  templateUrl: './ng-do-check-on-changes-comp.html',
  styleUrl: './ng-do-check-on-changes-comp.css'
})
export class NgDoCheckOnChangesComp {

    value = 0;

  changeValue() {
    this.value++;
  }

}
