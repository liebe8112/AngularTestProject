import { Component } from '@angular/core';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-animations',
  standalone: true,
  templateUrl: 'animations-component.html',
  styleUrls: ['animations-component.css'],
  animations: [
    trigger('boxAnimation', [
      state('small', style({ width: '100px', height: '100px', backgroundColor: 'red' , transform:'rotate(0deg)' })),
      state('large', style({ width: '200px', height: '200px', backgroundColor: 'blue', transform:'rotate(153deg)' })),
      transition('small <=> large', [animate('500ms ease-in-out')])
    ])
  ]
})
export class AnimationsComponent {

   state: 'small' | 'large' = 'small';

  toggle() {
    this.state = this.state === 'small' ? 'large' : 'small';
  }
  
}
