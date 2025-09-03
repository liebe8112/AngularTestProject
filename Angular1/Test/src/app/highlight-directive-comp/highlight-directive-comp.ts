import { Component } from '@angular/core';
import {HighlightDirective } from './highlight-directive'

@Component({
  selector: 'app-highlight-directive-comp',
  imports: [],
  templateUrl: './highlight-directive-comp.html',
  styleUrl: './highlight-directive-comp.css',
    hostDirectives: [
    {
      directive: HighlightDirective,
      inputs: ['color'], // 暴露 color 给组件外部
    },
  ]
})
export class HighlightDirectiveComp {

   constructor(private highlightDirective: HighlightDirective) {}

 color = 'lightgreen'; // 默认高亮颜色，可被外部覆盖
}
