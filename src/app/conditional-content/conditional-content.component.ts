import { Component , Input} from '@angular/core';

@Component({
  selector: 'app-conditional-content',
  templateUrl: './conditional-content.component.html',
  styleUrls: ['./conditional-content.component.css']
})
export class ConditionalContentComponent {
 @Input() showHeader: boolean = true;
 @Input() showBody: boolean = true;
 @Input() showFooter:boolean = true;
}
