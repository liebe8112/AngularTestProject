import { Component, Optional, Self, SkipSelf } from '@angular/core';
import { LoggerService } from './logger.service';

@Component({
  selector: 'app-child',
  template: `<p>app-child  子组件</p>`,
  providers: [] // 子组件不提供服务
})
export class ChildComponent {
  constructor(
    @Self() @Optional() private selfLogger: LoggerService | null,
    @SkipSelf() @Optional() private skipSelfLogger: LoggerService | null
  ) {
    console.log('Self logger:', selfLogger);         // null，因为子组件自己没有提供
    console.log('SkipSelf logger:', skipSelfLogger); // 父组件提供的 LoggerService
  }
}