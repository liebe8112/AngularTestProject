import { Component, Input  } from '@angular/core';

@Component({
  selector: 'app-custom-define-elment-comp',
  standalone: true,
  imports: [],
  templateUrl: './custom-define-elment-comp.html',
  styleUrl: './custom-define-elment-comp.css'
})
export class CustomDefineElmentComp {
   @Input() name = 'Angular';
}

