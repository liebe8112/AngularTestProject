import { Directive, HostBinding,  ElementRef, HostListener, Input  } from '@angular/core';

@Directive({
  selector: '[appHighlight1]',
  standalone:true
})
export class Highlight1Directive {

  @Input() color: string = 'yellow';

  constructor(private el: ElementRef) {}
  @HostBinding('style.color') backgroundColor = "";

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.color);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }

}


@Directive({
  selector: '[appTooltip]',
  standalone:true
})
export class TooltipDirective {
  @Input() tooltipText: string = 'ddd';

  // Logic for showing and hiding tooltip
}
