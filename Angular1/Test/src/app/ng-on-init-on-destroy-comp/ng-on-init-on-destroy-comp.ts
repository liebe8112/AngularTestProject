import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-ng-on-init-on-destroy-comp',
  imports: [],
  templateUrl: './ng-on-init-on-destroy-comp.html',
  styleUrl: './ng-on-init-on-destroy-comp.css'
})
export class NgOnInitOnDestroyComp implements OnInit, OnDestroy{
counter = 0;
  private intervalId: any;
  private isCounting = false;

  // OnInit 生命周期钩子
  ngOnInit(): void {
    console.log('组件初始化完成');
  }

  // OnDestroy 生命周期钩子
  ngOnDestroy(): void {
     console.log('组件即将销毁');
    this.stopCounter();
  }

  toggleCounter() {
    if (this.isCounting) {
      this.stopCounter();
    } else {
      this.startCounter();
    }
  }

  private startCounter() {
    this.isCounting = true;
    this.intervalId = setInterval(() => {
      this.counter++;
    }, 1000);
  }

  private stopCounter() {
    this.isCounting = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
