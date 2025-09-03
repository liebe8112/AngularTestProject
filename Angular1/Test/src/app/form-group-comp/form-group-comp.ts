import { Component } from '@angular/core';
import { FormGroup, FormControl, FormArray, FormRecord, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-group-comp',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-group-comp.html',
  styleUrl: './form-group-comp.css'
})
export class FormGroupComp {

    // 定义 FormGroup
  userForm = new FormGroup({
    name: new FormControl<string | null>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    email: new FormControl<string | null>('', {
      validators: [Validators.required, Validators.email]
    }),
    age: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(18)]
    })
  });

  // 提交表单
  onSubmit() {
    if (this.userForm.valid) {
      console.log('表单值:', this.userForm.value);
    } else {
      console.log('表单无效');
    }
  }


    

}
