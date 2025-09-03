import { Component, Input, OnChanges, SimpleChanges, DoCheck } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `
    <p>子组件接收到的值: {{ inputValue }}</p>
    <p>ngDoCheck 调用次数: {{ doCheckCount }}</p>
  `,
})
export class ChildComponent implements OnChanges, DoCheck {
  @Input() inputValue!: number;
  doCheckCount = 0;

  // ngOnChanges 会在 @Input 属性变化时触发
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inputValue']) {
      console.log('ngOnChanges:', changes['inputValue'].previousValue, '->', changes['inputValue'].currentValue);
    }
  }

  // ngDoCheck 在每次变更检测时调用，可以自定义检测逻辑
  ngDoCheck(): void {
    this.doCheckCount++;
    console.log('ngDoCheck 调用次数:', this.doCheckCount);
  }
}