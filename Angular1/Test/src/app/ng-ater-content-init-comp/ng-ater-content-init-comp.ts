import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import {ContentInitComponent } from './content-init.component'


@Component({
  selector: 'app-ng-ater-content-init-comp',
  imports: [FormsModule, ContentInitComponent],
  templateUrl: './ng-ater-content-init-comp.html',
  styleUrl: './ng-ater-content-init-comp.css'
})
export class NgAterContentInitComp {
   parentText = '初始投影文本';
}
