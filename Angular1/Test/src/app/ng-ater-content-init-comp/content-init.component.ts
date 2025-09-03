import { AfterContentInit, Component, ContentChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-content-init',
  template: `
    <div class="card">
      <div class="card-header">
        <ng-content select="[card-title]"></ng-content>
      </div>
      <div class="card-body">
        <ng-content select="[card-body]"></ng-content>
        <p>子组件捕获的投影内容: {{ projectedText }}</p>

        <button (click)="changeText()">修改投影内容</button>
      </div>
    </div>
  `,
  styles: [`
    .card { border: 1px solid #ccc; padding: 8px; margin: 8px; border-radius: 6px; }
    .card-header { font-weight: bold; margin-bottom: 8px; }
    .card-body { margin-bottom: 8px; }
    button { margin-top: 8px; }
  `]
})
export class ContentInitComponent implements AfterContentInit {
  @ContentChild('projected', { static: false }) projectedElem!: ElementRef;

  projectedText = '';

  ngAfterContentInit(): void {
    // 投影内容在这里已经可用
    if (this.projectedElem) {
      this.projectedText = this.projectedElem.nativeElement.textContent;
      console.log('ngAfterContentInit 捕获到投影内容:', this.projectedText);
    }
  }

  changeText() {
    if (this.projectedElem) {
      this.projectedElem.nativeElement.textContent = '子组件修改的内容';
      this.projectedText = this.projectedElem.nativeElement.textContent;
    }
  }
}