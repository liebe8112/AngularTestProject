import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
   title:string ="";
   strTest:String ="";

  ngOnInit(): void {

    this.title = 'myAngularProject';
    this.strTest = "this ist angular test info";
  }
}
