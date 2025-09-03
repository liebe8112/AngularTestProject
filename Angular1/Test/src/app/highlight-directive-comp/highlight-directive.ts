import { Directive, ElementRef, Input, Renderer2, OnChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightTest]',
})
export class HighlightDirective implements OnChanges {
  @Input() color: string = 'yellow'; // 可通过 hostDirectives inputs 绑定

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges() {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.color);
  }
}