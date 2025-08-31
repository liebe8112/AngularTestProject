import { Component } from '@angular/core';
import { LoggerService } from './logger.service';
import {ChildComponent } from './child.component'


@Component({
  selector: 'app-log-service-self-optional',
  imports: [ChildComponent],
  templateUrl: './log-service-self-optional.html',
  styleUrl: './log-service-self-optional.css',
  providers: [LoggerService] // 父组件提供 LoggerService
})
export class LogServiceSelfOptional {

   message = '';

  onClick($event:any) {
    this.message = '你点击了按钮！';
    alert('parent 按钮被点击了' );
    
  }

}


