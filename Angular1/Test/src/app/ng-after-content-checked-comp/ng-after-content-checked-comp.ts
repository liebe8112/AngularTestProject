import { Component } from '@angular/core';
import {ContentCheckComponent } from './content-check.component'
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-ng-after-content-checked-comp',
  imports: [ContentCheckComponent,FormsModule],
  templateUrl: './ng-after-content-checked-comp.html',
  styleUrl: './ng-after-content-checked-comp.css'
})
export class NgAfterContentCheckedComp {
  parentText = '初始投影文本';

    changeText() {
    this.parentText = '点击按钮修改后的文本';
  }
}
