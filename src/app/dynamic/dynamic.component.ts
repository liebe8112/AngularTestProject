import { Component , ViewChild, ViewContainerRef, ComponentFactoryResolver } from '@angular/core';

@Component({
  selector: 'app-dynamic',
  templateUrl: './dynamic.component.html',
  styleUrls: ['./dynamic.component.css']
})
export class DynamicComponent {

}

@Component({
  selector: 'app-create-dynamic-comp',
  template: `<ng-template #dynamicContainer></ng-template>
            <button (click) = "loadComponent()">Click Button</button>`,
})
export class ParentComponent {
  @ViewChild('dynamicContainer', { read: ViewContainerRef, static: true }) container!: ViewContainerRef;

  constructor(private componentFactoryResolver: ComponentFactoryResolver) {}

  loadComponent() {
    // 获取组件的工厂
    const componentFactory = this.componentFactoryResolver.resolveComponentFactory(DynamicComponent);

    // 清空当前容器中的内容
    this.container.clear();

    // 动态创建并插入组件
    this.container.createComponent(componentFactory);
  }
}