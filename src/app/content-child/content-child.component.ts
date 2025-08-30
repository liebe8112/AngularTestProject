import { Component, ContentChild, AfterContentInit, ElementRef } from '@angular/core';


@Component({
  selector: 'app-projectedComponent',
   template: `<p> this is a projected componenten </p>`
  
})
export class ProjectedComponent {

  public message = "Hello from Projected Component";
  
  SayHello(){
    alert(this.message);
  }

}

@Component({
  selector: 'app-content-child',
  template: `<ng-content></ng-content> 
  <button (click) = "this.projectedComponent.SayHello()">click</button>
  <button (click) = "showMessage()">click2</button>
  `,
  styleUrls: ['./content-child.component.css']
})
export class ContentChildComponent {

  @ContentChild(ProjectedComponent, { static: false }) projectedComponent!: ProjectedComponent;
  @ContentChild('contentParagraph', {static:false}) paragraph!:ElementRef;
  /*
  ngAfterContentInit() {
    if (this.projectedComponent) {
      this.projectedComponent.SayHello();  // 调用投影组件的方法
    }
  }*/

    showMessage(){
      alert(this.paragraph.nativeElement.textContent);
    }

}

