import { Component, Input, OnChanges, SimpleChanges, ViewChild  } from '@angular/core';

@Component({
  selector: 'app-ng-changes-component',
  templateUrl: './ng-changes-component.component.html',
  styleUrls: ['./ng-changes-component.component.css']
})
export class NgChangesComponentComponent  implements OnChanges  {
  @Input() count!: number;

  @ViewChild("showMessage", {static:true}) ViewChildShowMessage : any
  @Input() name!: string;
  @Input() age!: number;



  ngOnChanges(changes: SimpleChanges): void {

    if (changes['name']) {
      this.ViewChildShowMessage.nativeElement.innerText = `showMessage: name 发生变化: 从 ${changes['name'].previousValue} 到 ${changes['name'].currentValue}`;
    }
    if (changes['age']) {
      this.ViewChildShowMessage.nativeElement.innerText = `showMessage : age 发生变化: 从 ${changes['age'].previousValue} 到 ${changes['age'].currentValue}`;
    }
    
    if (changes['count']) {
      const previousValue = changes['count'].previousValue;
      const currentValue = changes['count'].currentValue;

      this.ViewChildShowMessage.nativeElement.innerText  =  `count 发生变化: 从 ${previousValue} 到 ${currentValue}`;

    }
  }


}
