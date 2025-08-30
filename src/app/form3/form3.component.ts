import { Component } from '@angular/core';
import { FormRecord, FormControl, Validators } from '@angular/forms';
@Component({
  selector: 'app-form3',
  templateUrl: './form3.component.html',
  styleUrls: ['./form3.component.css']
})
export class Form3Component {
  testngnamechange:string = "testngnamechange";

  // 使用 FormRecord 创建一个动态的表单
  profileForm = new FormRecord({
    name: new FormControl('John Doe', Validators.required),
    age: new FormControl(25, [Validators.required, Validators.min(18)])
  });

  // 动态添加表单控件
  addControl(controlName: string) {
    this.profileForm.addControl(controlName, new FormControl('', Validators.required));
  }

  // 移除表单控件
  removeControl(controlName: string) {
    this.profileForm.removeControl(controlName);
  }

  onNameChange(newName:string){
    this.testngnamechange = "Change to :  "  + newName;
  }

  // 提交表单时调用的函数
  onSubmit() {
    if (this.profileForm.valid) {
      console.log('表单数据:', this.profileForm.value);
    } else {
      console.log('表单无效');
    }
  }
}
