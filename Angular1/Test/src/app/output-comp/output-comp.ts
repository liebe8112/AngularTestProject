import { Component } from '@angular/core';
import {ChildComponent } from './outputChild'

@Component({
  selector: 'app-output-comp',
  imports: [ChildComponent],
  templateUrl: './output-comp.html',
  styleUrl: './output-comp.css'
})
export class OutputComp {

    message = '';

  handleNotification(event: string) {
    this.message = event;
    alert('收到子组件消息 来自 child:'+ event);
  }

}
