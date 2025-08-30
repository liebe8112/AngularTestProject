import { Component } from '@angular/core';
import { trigger, state, style, animate, transition, group } from '@angular/animations';


@Component({
  selector: 'app-size-opacity',
  template: `
    <div [@changeSizeOpacity]="state" class="box"></div>
    <button (click)="toggle()">Animate</button>
  `,
  animations: [
    trigger('changeSizeOpacity', [
      state('start', style({ width: '100px', height: '100px', opacity: 1 })),
      state('end', style({ width: '200px', height: '200px', opacity: 0.5 })),
      transition('start => end', [
        group([
          animate('1s', style({ width: '200px', height: '200px' })),
          animate('1.5s', style({ opacity: 0.5 }))
        ])
      ]),
      transition('end => start', [
        group([
          animate('1s', style({ width: '100px', height: '100px' })),
          animate('1.5s', style({ opacity: 1 }))
        ])
      ])
    ])
  ],
  styles: [
    `
      .box {
        background-color: #42a5f5;
        margin: 20px;
        border-radius: 8px;
      }
    `
  ]
})
export class AnimateCComponent {
  state = 'start';

  toggle() {
    this.state = this.state === 'start' ? 'end' : 'start';
  }
}
