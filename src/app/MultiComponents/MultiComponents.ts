import { Component, ElementRef, HostListener, Injectable, Input, OnDestroy, OnInit, PipeTransform } from '@angular/core';
import { Directive, HostBinding } from '@angular/core';
import {Pipe}   from '@angular/core'; 
import {HttpClient, HttpHandler} from '@angular/common/http';
import {Subscription} from 'rxjs';
import * as $ from "jquery";


@Directive({
  selector:'[ChangeStyleHost]',
})
export class ChangeStyleComponent {
  constructor(el:ElementRef){
    el.nativeElement.style.backgroundColor="red";
    el.nativeElement.style.fontSize="20px";
    el.nativeElement.style.color="blue";
  }
}

@Directive({
  selector:'[HostBindingDemo]',
})
export class HostBindingComponent {
  @HostBinding('style.backgroundColor') backgroundColor="#4ee705";
  constructor(el:ElementRef){
  }
}

@Pipe({name:"Welcome"})
export class WelcomePipe implements PipeTransform {
 transform(value: any):string {
   if(!value){
    return value;
   }
   if(typeof value !== "string"){
    return "es is not type string!";
   }

   return "Welecome to  " +value;
 }
  constructor(){}
}

@Pipe({name:"exclamation"})
export class ExclamationPipe implements PipeTransform{
  transform(value: string, ...args: any[]):any {
    let result:string = "Self definie Pipe: " +  value.toUpperCase() +"! <br>";
    if(args.length > 0){
      args.forEach(function(value, index){
        result = result+ " <br>"  +" with param " + index + "  value: " + value;
      })
    }
    return result;
  }
}

@Injectable({
  providedIn: 'root'
})
export class HttpComponentDemo implements OnDestroy{
  private oHttp:Subscription | undefined;
  constructor( private httpClient:HttpClient){
  }

  getData(){
    this.oHttp = this.httpClient.get('https://jsonplaceholder/typicode.com/invalid-url')
    .subscribe(data => console.log(data));
  }

  ngOnDestroy(): void {
    if(this.oHttp)
    {
      this.oHttp.unsubscribe();
    }
  }
}

@Component({
  selector:"svg-component",
  templateUrl:"./SvgComponent.svg",
  
})
export class SvgComponent{
  fillColor="rgb(250,20,160)";
  changeColor(){
    let r=Math.floor(Math.random()*106);
    let g=Math.floor(Math.random()*206);
    let b=Math.floor(Math.random()*56);
    this.fillColor = "rgb(${r}, ${g}, ${b}) ";
  }
}


@Component({
  selector:"ZippyMultislot",
  template:`<h2> Multi-slot content projection </h2>
  City:
  <ng-content select ="[City]" > </ng-content>

    default:
      <ng-content> </ng-content>
      
      Question:
      <ng-content select ="[question]" > </ng-content>
      `,
})
export class ZippyMultislotComponent{
}

@Directive({
  selector:'[appHighlight]'
})
export class HighlightDirective{

  @Input()
  appHighlight = "";

  @Input()
  defaultColor = "";
  
  constructor(private el:ElementRef){}

  @HostListener('mouseenter') onMouseEnter(){
    this.highlight('green');
  }

  @HostListener('mouseleave') onMouseLeave(){
    this.highlight(this.appHighlight || this.defaultColor ||'red');
  }

  public highlight(color:string){
    this.el.nativeElement.style.backgroundColor =color;
  }
}