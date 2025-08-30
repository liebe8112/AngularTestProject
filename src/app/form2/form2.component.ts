import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-form2',
  templateUrl: './form2.component.html',
  styleUrls: ['./form2.component.css']
})
export class Form2Component {
 // 创建一个 FormGroup 实例，并定义其包含的 FormControl
  profileForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    age: new FormControl('', [Validators.required, Validators.min(18)])
  });

  // 提交表单时调用的函数
  onSubmit() {
    if (this.profileForm.valid) {
      console.log('表单数据:', this.profileForm.value);
    } else {
      console.log('表单无效');
    }
  }

  // 获取表单控件的快捷方式
  get firstName() { return this.profileForm.get('firstName'); }
  get lastName() { return this.profileForm.get('lastName'); }
  get email() { return this.profileForm.get('email'); }
  get age() { return this.profileForm.get('age'); }
}
