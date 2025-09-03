import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-array-comp',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './form-array-comp.html',
  styleUrl: './form-array-comp.css'
})
export class FormArrayComp {
  myForm: FormGroup;

    constructor(private fb: FormBuilder) {
    this.myForm = this.fb.group({
      name: ['', Validators.required],
      skills: this.fb.array([this.createSkill()])
    });
  }

   // 创建单个技能的 FormGroup
  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      level: ['', Validators.required]
    });
  }

   // 获取 FormArray
  get skills(): FormArray {
    return this.myForm.get('skills') as FormArray;
  }


   // 添加新技能
  addSkill() {
    this.skills.push(this.createSkill());
  }


  // 删除技能
  removeSkill(index: number) {
    this.skills.removeAt(index);
  }


submit() {
    console.log(this.myForm.value);
  }



}
