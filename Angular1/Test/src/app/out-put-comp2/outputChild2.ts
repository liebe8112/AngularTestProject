import { Component } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-child',
  template: `
    <button (click)="sendMessage()">点击发送消息</button>
  `,
  // outputs 数组声明输出事件
  outputs: ['notify']
})
export class ChildComponent {
  // 定义 Subject
  notify = new Subject<string>();

  sendMessage() {
    this.notify.next('子组件消息：按钮被点击了！');
  }
}