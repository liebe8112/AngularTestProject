import { AfterContentInit, Component, ContentChild, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector:'app-child',
  template:`<p> Child componenent content</p>`
})
export class ChildComponent{}


@Component({
  selector: 'app-after-content-init-comp',
  template: `<div>
    <ng-content></ng-content>
  </div>`,
  styleUrls: ['./after-content-init-comp.component.css']
})
export class AfterContentInitCompComponent implements AfterContentInit {
  
  @ContentChild(ChildComponent) childComponent!: ChildComponent;


  ngAfterContentInit(): void {
    if(this.childComponent)
    {
      console.log("nfAfterContentInit: 投影内容已经插入！");
    }
    
    
  }
}
