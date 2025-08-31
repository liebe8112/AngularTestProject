import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[Hostlistener]'
})
export class HighlightDirective {
  @HostBinding('style.backgroundColor') bgColor = '';
  @HostBinding('class.Directiveactive') isActive = false;

   @Input() testHighlightColor = 'blue';

  @HostListener('mouseenter')
  onEnter() {
    this.bgColor = 'red';
    this.isActive = true;
  }

  @HostListener('mouseleave')
  onLeave() {
    this.bgColor = this.testHighlightColor;
    this.isActive = false;
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {

    alert('宿主元素被点击了！坐标:'+ event.clientX +' '+  event.clientY);
 
  }

  @HostListener('window:resize', ['$event'])
onResize(event: UIEvent) {
  console.log('窗口大小改变:', (event.target as Window).innerWidth);
}

@HostListener('document:keydown.escape', ['$event'])
onEscape(event: Event) {
  console.log('按下了 ESC 键');
}
}