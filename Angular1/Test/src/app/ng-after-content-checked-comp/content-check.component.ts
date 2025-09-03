import { AfterContentChecked, Component, ContentChild, ElementRef, Input } from '@angular/core';

@Component({
  selector: 'app-content-check',
  template: `
    <div class="card">
      <div class="card-header">
        <ng-content select="[card-title]"></ng-content>
      </div>
      <div class="card-body">
        <ng-content select="[card-body]"></ng-content>
        <p>子组件检测到内容: {{ projectedText }}</p>
      </div>
    </div>
  `,
  styles: [`
    .card { border: 1px solid #ccc; padding: 8px; margin: 8px; border-radius: 6px; }
    .card-header { font-weight: bold; margin-bottom: 8px; }
    .card-body { margin-bottom: 8px; }
  `]
})
export class ContentCheckComponent implements AfterContentChecked {
  // 获取投影内容
  @ContentChild('projected', { static: false }) projectedElem!: ElementRef;

  projectedText = '';

  ngAfterContentChecked(): void {
    if (this.projectedElem) {
      this.projectedText = this.projectedElem.nativeElement.textContent + ": Text from Parent ";
    }
  }
}