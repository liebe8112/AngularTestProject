import { Component, Input, OnInit, ViewChild } from '@angular/core';
import * as $ from "jquery";
import { MyServiceService } from './my-service.service';

@Component({
  selector: 'app-my-service',
  templateUrl: './my-service.component.html',
  styleUrls: ['./my-service.component.css']
})
export class MyServiceComponent implements OnInit{

  strMessage:string;

  @ViewChild("ViewChildValue", {static:true})
  public ViewChildDemoValue:any;

  @ViewChild("ViewChildComp", {static:true})
  public ViewChildCompValue:any;
  

  constructor(private oMyServiceService:MyServiceService){
    this.strMessage ="test";
  }
  showMessageByViewChild(){
    //console.log(this.oMyServiceService.getHerores());
    this.ViewChildDemoValue.nativeElement.innerText =  this.oMyServiceService.getHerores();
    // $("#myServiceDiv").append(this.oMyServiceService.getHerores());
  }

  showMessageByVariable(PElement:any){
    $(PElement).text( this.oMyServiceService.getHerores());
    console.log(PElement);
  }

  showMessage(){
    //console.log(this.oMyServiceService.getHerores());
    this.strMessage =  this.oMyServiceService.getHerores();
    // $("#myServiceDiv").append(this.oMyServiceService.getHerores());
  }
  ngOnInit(): void {
  }

  ngAfterViewInit() {
    //$("#myServiceDiv").html( this.message);
  }

}
