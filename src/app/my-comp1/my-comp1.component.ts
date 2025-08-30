import { Component, Injector, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import * as $ from "jquery";
import { Observable } from 'rxjs';
import { HttpComponentDemo } from '../MultiComponents/MultiComponents';
import { HttpClient } from '@angular/common/http';
import { AnimationsComponent } from '../animations/animations.component';
import { PopupService } from '../my-service/popup.service';
import { PopupComponent } from '../popup/popup.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { createCustomElement } from '@angular/elements';
import { ParentComponent } from '../dynamic/dynamic.component';
import { ActivatedRoute } from '@angular/router';
import {ProjectedComponent} from '../content-child/content-child.component';




interface Employee {
  Id : number,	
  FirstName:string,	
  LastName:string,	
  Email:string,
  Gender:string,	
  JobTitle:string
}

@Component({
  selector: 'MyComp1Component',
  templateUrl: './my-comp1.component.html',
  styleUrls: ['./my-comp1.component.css']
})
export class MyComp1Component implements OnInit{
  myCompTitle:string ="";
  imgUrl:string ="1.png";
  message:string ="";
  empList:string[]=new Array<string>;
  currentClasses:Record<string,boolean> ={};
  canSave:boolean =false;
  isUnchanged:boolean =false;
  isSpecial:boolean =false;
  isShow:boolean =false;
  profileForm:FormGroup = new FormGroup({});
  isStyle:boolean=true;

  name ="John";
  age=30;

  EmpfDatas: Employee[] = new Array<Employee>  ;
  nameControl!: FormControl;
  PipeTest:string;
  today:Date;
  numTest:number;
  obervable:Observable<string> | undefined;
  ngModelValue:Employee;

  ngSwitchUserLevel:string;

  strUsername:string ="";

  ngStyleObj ={
    "background-color":"gelb",
    color:"red",
    "font-size":"bold",
    "border-color":"green"
  }

  selectedOption:string ="";
  selectedWeb:string="Google";

  currentStyles:Record<string, string> ={};

  contextValues:any = { $implicit: 'Xixin Li', Job: 'Sotwareentwickler', age:45, city:"Karslruhe" };

  colorValue:string;

  dataObj :any;

  interfaceNames:string[]=["Dr. ID", "        ", "    Xixin Li   "]; 

  ngNonBindableString = "<h>this is ngNonBindable Testen! </h>";

  constructor(injector: Injector, public popup: PopupService, private route:ActivatedRoute){
    // Convert `PopupComponent` to a custom element.
    //const PopupElement = createCustomElement(PopupComponent, {injector});
    // Register the custom element with the browser.
    //customElements.define('popup-element', PopupElement);

    this.PipeTest ="Pipe command Test!";
    this.today = new Date();
    this.numTest = 234234;
    this.ngModelValue ={
      "Id": 1,
      "FirstName": "Johannah",
      "LastName": "Kiffin",
      "Email": "jkiffin0@google.pl",
      "Gender": "F",
      "JobTitle": "Administrative Assistant I"
    };


    this.dataObj ={
      name:"xixin Li",
      age:"45"
    }

    this.ngSwitchUserLevel="normale";
    this.strUsername="xixin Test Username";
    this.colorValue ="blue";
 }

  setCurrentStyles(){
    this.currentStyles={
      'font-weight':!this.isSpecial?'bold':'normal',
      'font-size':!this.isSpecial?'24px':'12px',
      'color':!this.isSpecial?'blue':'white',
      'background-color':!this.isSpecial?'red':'white',
    }
  }
  ShowInfos(){
    this.message ="after click, Hello World!";
    this.canSave =!this.canSave;
    this.isUnchanged =!this.isUnchanged;
    this.isSpecial =!this.isSpecial;
    this.obervable = new Observable(obverver =>{
      obverver.next("obverver 1" );
      obverver.next("obverver 2" );
      obverver.next("obverver 3" );
      obverver.next("obverver 4" );
      obverver.next("obverver 5" );
      obverver.next("obverver 6" );
      obverver.complete();
    })

    if( this.obervable)
    {
      //this.obervable.subscribe((value: string) => $("#ShowOvervable").append(value));
       this.obervable.subscribe((value: string) =>   console.log(value));
    }
  }

  changeSwitchCase(){
    let CaseArr = ["normale","vip","blackGold","default"];
    let randomNr = Math.floor(Math.random() * 4);
    this.ngSwitchUserLevel= CaseArr[randomNr];
    console.log(randomNr);
  }
  ChangeClasses(){
    /*
    this.currentClasses = {
      saveable:this.canSave,
      modified:this.isUnchanged,
      special:this.isSpecial
    }*/
    this.canSave =!this.canSave;
    this.isUnchanged =!this.isUnchanged;
    this.isSpecial =!this.isSpecial;
  }

  ChangeInfos(){
    this.isShow = !this.isShow;
  }

  doUsernameChange(firstParam :string, $event:any){
    this.strUsername = "username is changed: " + $event ;
    console.log($event);
    $("#changedUsername").append(this.strUsername);
    $("#changedUsername").append("<br/> And first Parameter: " + firstParam);
  }

  //output
  GetOutputValue($event:any){
    $("#showOutputInfo").append($event );
  }

  runEvent(inputvalue:any, inputvalue2:any)
  {
    $("#showinfodiv").append(inputvalue +"<br>");
    $("#showinfodiv").append(inputvalue2);
  }

  updateName(){
    this.name = "Xixin Li";
  }

  updateAge(){
    this.age = 45;
  }

  onSubmit(event:any){
    if(!this.profileForm.valid){
      console.log(this.profileForm.value)
    }
   
    console.warn(this.profileForm.value);
  }

  trackByFunction(index:number, item:any){
    return item.Id;
  }
  ngAfterContentInit(){

    this.nameControl.valueChanges.subscribe(newValue => {
      $("#PTest").text(`new Value:${newValue}`);
      console.log(`new Value:${newValue}`);
    });

    if( this.obervable)
    {
      //this.obervable.subscribe((value: string) => $("#ShowOvervable").append(value));
       this.obervable.subscribe((value: string) =>   console.log(value));
   
    }
  }
 ngOnInit(){
  this.nameControl = new FormControl("John Doe",[Validators.required, Validators.minLength(3)]);
 
  this.profileForm = new FormGroup({
    firstNameControl:new FormControl("",Validators.minLength(4)),
    lastNameControl:new FormControl("",Validators.required)
  });

 
     // 获取路径参数
     this.route.params.subscribe(params => {
      let test = params;
    })


    // 获取查询参数
    this.route.queryParams.subscribe(params => {
      let test = params;
    })

    // 获取片段
    this.route.fragment.subscribe(fragment => {
      let test = fragment;
    })


   

  this.myCompTitle  = "this is first myComp!";
  this.empList = ["Google", "Funkinform", "Baidu","Microsoft","SAP","Skype", "Baidu","Microsoft","SAP","Skype"];
  this.EmpfDatas = [{
    "Id": 1,
    "FirstName": "Johannah",
    "LastName": "Kiffin",
    "Email": "jkiffin0@google.pl",
    "Gender": "F",
    "JobTitle": "Administrative Assistant I"
  }, {
    "Id": 2,
    "FirstName": "Eldin",
    "LastName": "Astbery",
    "Email": "eastbery1@geocities.jp",
    "Gender": "M",
    "JobTitle": "Senior Editor"
  }, {
    "Id": 3,
    "FirstName": "Nahum",
    "LastName": "Mounce",
    "Email": "nmounce2@vk.com",
    "Gender": "M",
    "JobTitle": "Programmer II"
  }, {
    "Id": 4,
    "FirstName": "Gallard",
    "LastName": "Standell",
    "Email": "gstandell3@europa.eu",
    "Gender": "M",
    "JobTitle": "Account Representative II"
  }, {
    "Id": 5,
    "FirstName": "Koenraad",
    "LastName": "Domleo",
    "Email": "kdomleo4@cornell.edu",
    "Gender": "M",
    "JobTitle": "Quality Control Specialist"
  }, {
    "Id": 6,
    "FirstName": "Uriah",
    "LastName": "Turbat",
    "Email": "uturbat5@aol.com",
    "Gender": "M",
    "JobTitle": "Accounting Assistant II"
  }, {
    "Id": 7,
    "FirstName": "Waldemar",
    "LastName": "Fowley",
    "Email": "wfowley6@sun.com",
    "Gender": "M",
    "JobTitle": "Account Coordinator"
  }, {
    "Id": 8,
    "FirstName": "Rodolfo",
    "LastName": "Trenchard",
    "Email": "rtrenchard7@yandex.ru",
    "Gender": "M",
    "JobTitle": "Data Coordiator"
  }, {
    "Id": 9,
    "FirstName": "Konstance",
    "LastName": "Dudek",
    "Email": "kdudek8@techcrunch.com",
    "Gender": "F",
    "JobTitle": "Administrative Assistant I"
  }, {
    "Id": 10,
    "FirstName": "Monti",
    "LastName": "Perton",
    "Email": "mperton9@youtube.com",
    "Gender": "M",
    "JobTitle": "Operator"
  }];


 }
}
