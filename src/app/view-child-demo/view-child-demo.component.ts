import { Component, ViewChild } from '@angular/core';
import * as $ from "jquery";
import { MyServiceComponent } from '../my-service/my-service.component'


@Component({
  selector: 'ViewChildDemoComponent',
  templateUrl: './view-child-demo.component.html',
  styleUrls: ['./view-child-demo.component.css']
})
export class ViewChildDemoComponent {
  @ViewChild("ViewChildValue", {static:true})
  public ViewChildDemoValue:any;
 
  constructor(){

  }

  ngAfterViewInit() {
     //this.ViewChildDemoValue.nativeElement.style.color = "red";
     //this.ViewChildDemoValue.nativeElement.style.fontSize = "26px";
     $("#ViewchildDivTest").css({"background-color": "red", "font-size": "120%"});
     // alert(
     //  (document.getElementById("UnserInpurtTest") as HTMLInputElement).value
     //);
   }

  

}
