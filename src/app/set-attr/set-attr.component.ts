import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-set-attr',
  templateUrl: './set-attr.component.html',
  styleUrls: ['./set-attr.component.css']
})
export class SetAttrComponent implements OnInit {

  data:any;
  constructor(){}

ngOnInit(): void {
  this.data = {
    name:"Angular",
    version:12
  }
}

  SetAngularAttrubute () :string
  {
    return "test set attribute!"
  }

  dataInfo='initial data';
  updateData(){
    this.dataInfo = "updated data!";
  }

}
