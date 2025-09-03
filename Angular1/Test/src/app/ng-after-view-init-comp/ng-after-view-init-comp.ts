import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-ng-after-view-init-comp',
  imports: [],
  templateUrl: './ng-after-view-init-comp.html',
  styleUrl: './ng-after-view-init-comp.css'
})
export class NgAfterViewInitComp implements AfterViewInit{

   @ViewChild('titleRef') titleElement!: ElementRef;

  ngAfterViewInit(): void {
    // 视图已经初始化，可以访问 DOM 元素
    console.log('视图初始化完成');
    console.log('标题内容:', this.titleElement.nativeElement.textContent);

    // 可以直接操作 DOM
    this.titleElement.nativeElement.style.color = 'blue';
  }

  changeText() {
    this.titleElement.nativeElement.textContent = '文本已被修改!';
  }

}
