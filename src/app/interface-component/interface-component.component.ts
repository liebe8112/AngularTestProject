import { Component, Input } from '@angular/core';
import { AdComponent } from './AdComponent';
import * as $ from "jquery";

@Component({
  selector: 'app-interface-component',
  templateUrl: './interface-component.component.html',
  styleUrls: ['./interface-component.component.css']
})
export class InterfaceComponentComponent implements AdComponent {
    @Input()
    data:any
    ShowMessage:string ="";

    showmessage():void{
      this.ShowMessage =  this.data.name +"----" + this.data.age ;
   
    }

 

    
}
