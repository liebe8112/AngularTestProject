import { Component } from '@angular/core';
import {  Input } from '@angular/core';
import { FormsModule } from '@angular/forms'; 


@Component({
  selector: 'app-input-setter-getter-comp',
  imports: [FormsModule],
  templateUrl: './input-setter-getter-comp.html',
  styleUrl: './input-setter-getter-comp.css'
})
export class InputSetterGetterComp {

    public _name = '';

  // 用 getter / setter 包装 @Input
  @Input()
  get name(): string {
    return this._name.toUpperCase() + " <= Input name set "; // getter 转换输出
  }
  set name(value: string) {
    console.log('Input name set:', value);
    this._name =  value?.trim() ?? '' ;
  }

  @Input() age = 0;

  get displayName(): string {
    return this._name || 'Unbekannt';
  }

}
