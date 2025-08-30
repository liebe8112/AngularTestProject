import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

@Component({
  selector: 'app-define-validation-funktion',
  templateUrl: './define-validation-funktion.component.html',
  styleUrls: ['./define-validation-funktion.component.css']
})
export class DefineValidationFUnktionComponent {
  myForm:FormGroup;
  existingUsernames:string[] = ["John","Jane","Admin"];

  constructor(private fb:FormBuilder)
  {
    this.myForm = this.fb.group({
      username:['',[],[usernameTakenValidator(this.existingUsernames)]]
    });
  }

  onSubmit(){
    if(this.myForm.valid){
      console.log(this.myForm.value);
    }
  }

}



// 创建一个同步验证器，验证用户名至少包含 5 个字符
export function minLengthValidator(minLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) {
      return null; // 如果输入为空，不验证
    }
    return value.length >= minLength ? null : { minLength: { requiredLength: minLength, actualLength: value.length } };
  };
}


// 模拟服务器端用户名是否存在的异步验证
export function usernameTakenValidator(existingUsernames: string[]): (control: AbstractControl) => Observable<ValidationErrors | null> {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const value = control.value;
    // 模拟异步请求，通过延迟返回 Observable
    return of(existingUsernames.includes(value)).pipe(
      delay(1000), // 模拟网络延迟
      map(isTaken => (isTaken ? { usernameTaken: true } : null))
    );
  };
}
