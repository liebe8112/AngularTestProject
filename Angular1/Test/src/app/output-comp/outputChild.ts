import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `
    <button (click)="notifyParent()">点击通知父组件</button>
  `,
})
export class ChildComponent {
  @Output("ChildOutput") notify: EventEmitter<string> = new EventEmitter();

  notifyParent() {
    this.notify.emit('子组件的消息：按钮被点击了！');
  }
}