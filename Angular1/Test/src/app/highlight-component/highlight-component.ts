import { Component } from '@angular/core';
import {  HostBinding } from '@angular/core';

@Component({
  selector: 'app-highlight-component',
  imports: [],
  templateUrl: './highlight-component.html',
  styleUrl: './highlight-component.css'
})
export class HighlightComponent {

 private isHovered = false;

  // 绑定宿主元素的 class
  @HostBinding('class.hovered')
  get hovered() {
    return this.isHovered;
  }

  // 绑定宿主元素的样式
  @HostBinding('style.backgroundColor')
  get bgColor() {
    return this.isHovered ? 'red' : 'grey';
  }

  // 绑定宿主元素的属性
  @HostBinding('attr.tabindex') tabindex = '0';

  // 事件处理
  onmouseenter() {
    this.isHovered = true;
  }
  onmouseleave() {
    this.isHovered = false;
  }


}
