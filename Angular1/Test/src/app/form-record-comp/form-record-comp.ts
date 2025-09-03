import { Component } from '@angular/core';
import { FormRecord, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-record-comp',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-record-comp.html',
  styleUrl: './form-record-comp.css'
})
export class FormRecordComp {
  // 使用 FormRecord<FormControl<string | null>> 初始化
  userForm = new FormRecord<FormControl<string  | null>>({
    name: new FormControl(''),
    email: new FormControl(''),
  });

  // 获取当前字段名
  get formKeys() {
    return Object.keys(this.userForm.controls);
  }

  // 动态添加新字段
  addField() {
    const newKey = 'phone';
    if (!this.userForm.controls[newKey]) {
      this.userForm.controls[newKey] = new FormControl('');
    }
  }

  // 提交表单
  submit() {
    console.log('表单值:', this.userForm.value);
    alert(JSON.stringify(this.userForm.value, null, 2));
  }

}
