import { Component, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { ChildComponent } from './outputChild2';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-out-put-comp2',
  imports: [ChildComponent],
  templateUrl: './out-put-comp2.html',
  styleUrl: './out-put-comp2.css'
})
export class OutPutComp2  implements OnDestroy{

  message = '';
  private subscription!: Subscription;

  @ViewChild(ChildComponent) childComponent!: ChildComponent;

  ngAfterViewInit() {
    // 可以直接订阅 Subject
    this.subscription = this.childComponent.notify.subscribe(msg => {
      console.log('通过 Subject 收到子组件消息:', msg);
      this.message = msg;
    });
  }

  // 模板绑定的方法也能接收事件
  onChildNotify(msg: any) {
    console.log('通过模板绑定接收消息:', msg);
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

}
