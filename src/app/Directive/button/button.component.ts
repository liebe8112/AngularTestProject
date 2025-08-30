import { Component } from '@angular/core';
import { Highlight1Directive, TooltipDirective } from '../highlight1.directive';

@Component({
  selector: 'app-button',
  template: `<button>Hover me!</button> <div>this ist host directive test!</div>`,
  styleUrls: ['./button.component.css'],
 
  hostDirectives:[
    {
      directive:Highlight1Directive,
      inputs:['color:appHighlight1']
    },
    {
      directive:TooltipDirective,
      inputs:['tooltipText: appTooltip']
    }
  ]
})
export class ButtonComponent {

}
