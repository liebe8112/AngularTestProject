import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import * as $ from "jquery";

@Component({
  selector: 'AnimationsComponentDemo',
  templateUrl: './animations.component.html',
  styleUrls: ['./animations.component.css'],
  animations:[
    trigger('myTrigger', [
      state("inactive", style({
        backgroundColor:"red",
      })),
      state("active",style({
        backgroundColor:"green"
      })),
      transition("inactive=> active",animate("1000ms ease-in")),
      transition("active => inactive",animate("1000ms ease-out"))
    ])
  ]
})
export class AnimationsComponent {
  state = 'inavtive';
  @Input()
  public ChildName:string = "";

  @Output()
  public cryEvent = new EventEmitter();

  constructor(){
  }

  toggleState(){
    this.state = this.state === "inactive"?"active":"inactive";
    this.ChildName =this.ChildName + "   Animation is starting....!";
    //console.log($("#childToParentEmitter").val());
    this.cryEvent.emit($("#childToParentEmitter").val())
  }

}
