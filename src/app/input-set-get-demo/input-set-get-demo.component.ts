import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input-set-get-demo',
  templateUrl: './input-set-get-demo.component.html',
  styleUrls: ['./input-set-get-demo.component.css']
})
export class InputSetGetDemoComponent {
  private _setgetname:string ="";
    
  @Input()
  get setgetname(){return this._setgetname;}
  set setgetname(setgetname:string)
  {
    this._setgetname =(setgetname&&setgetname.trim() || '<no name set>');
  }
}
