import { Component, ElementRef, OnInit , ViewChild} from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-example',
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" ngClass="myCompCss">
      <label>
        Username:
        <input formControlName="username">
      </label>
      <label>
        Password:
        <input type="password" formControlName="password">
      </label>
      <label>
        Email:
        <input type="email" formControlName="email">
      </label>
      <br/>
      <label>
      age:
        <input type="number" formControlName="age">
      </label>
      <button type="submit">Submit</button>
    </form>
    <br/><br/><br/>
    Infos:
    <label #ShowMsgLabel  > {{showMessage}}</label>
  `,
    styleUrls: ['./my-comp2.component.css']
})
export class MyComp2Component implements OnInit {
  // 创建一个 FormGroup
  public loginForm!: FormGroup;
  public showMessage: any= "";
  @ViewChild('ShowMsgLabel') showMsgLabel! :ElementRef;

  ngOnInit() {
    this.loginForm = new FormGroup({
      // 创建两个 FormControl
      username: new FormControl('', [Validators.required, Validators.minLength(6)]),
      password: new FormControl('',  [Validators.required,  Validators.minLength(6)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      age: new FormControl('', [Validators.required, Validators.min(18)])
    });
  }

  onSubmit() {

    this.showMessage = this.loginForm.status;

    if(this.loginForm.status == "INVALID")
    {
      let el =  this.showMsgLabel.nativeElement;
      el.setAttribute('style', 'color: red; ');
      // this.renderer.setStyle(this.el.nativeElement, 'background', 'yellow');

    }

    console.log(this.loginForm.value); // 获取表单的值
  }
}

