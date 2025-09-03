import { Component , Input } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-ng-content-multi-comp',
  imports: [FormsModule],
  templateUrl: './ng-content-multi-comp.html',
  styleUrl: './ng-content-multi-comp.css'
})
export class NgContentMultiComp {

  @Input() editableText = ''; // 可通过父组件传入初始值

}
