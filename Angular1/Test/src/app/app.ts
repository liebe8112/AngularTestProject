import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AuthInterceptor} from './auth-interceptor/auth-interceptor'
import {HighlightDirective } from './directive/host-listener'
import {HighlightComponent} from './highlight-component/highlight-component'
import {LogServiceSelfOptional } from './log-service-self-optional/log-service-self-optional'
import {AnimationsComponent } from './animations-component/animations-component'
import {AsyncPipeKomponent } from './async-pipe-komponent/async-pipe-komponent'
import {AttributeSelectorComp } from './attribute-selector-comp/attribute-selector-comp'
import {ChangeDetectorRefComp } from './change-detector-ref-comp/change-detector-ref-comp'
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import {ProvideTokenComp } from './provide-token-comp/provide-token-comp'
import {FormArrayComp } from './form-array-comp/form-array-comp'
import {FormGroupComp } from './form-group-comp/form-group-comp'
import {FormRecordComp } from './form-record-comp/form-record-comp'
import {HighlightDirectiveComp } from './highlight-directive-comp/highlight-directive-comp'
import {InputSetterGetterComp } from './input-setter-getter-comp/input-setter-getter-comp'
import {NgContentMultiComp } from './ng-content-multi-comp/ng-content-multi-comp'
import {NgAfterContentCheckedComp } from './ng-after-content-checked-comp/ng-after-content-checked-comp'
import {NgAterContentInitComp } from './ng-ater-content-init-comp/ng-ater-content-init-comp'
import {NgAfterViewInitComp } from './ng-after-view-init-comp/ng-after-view-init-comp'
import {NgOnInitOnDestroyComp } from './ng-on-init-on-destroy-comp/ng-on-init-on-destroy-comp'
import {NgDoCheckOnChangesComp } from './ng-do-check-on-changes-comp/ng-do-check-on-changes-comp'
import {OutputComp } from './output-comp/output-comp'
import {OutPutComp2 } from './out-put-comp2/out-put-comp2'



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AuthInterceptor, HighlightComponent, HighlightDirective,
    LogServiceSelfOptional, AnimationsComponent, AsyncPipeKomponent,AttributeSelectorComp,
    ChangeDetectorRefComp, ProvideTokenComp, FormArrayComp, FormGroupComp,FormRecordComp, NgContentMultiComp,
    HighlightDirectiveComp, InputSetterGetterComp, NgAfterContentCheckedComp, NgAterContentInitComp,
    NgAfterViewInitComp, NgOnInitOnDestroyComp,NgDoCheckOnChangesComp, OutputComp, OutPutComp2],
  templateUrl: './app.html',
   styleUrl: './app.css',
   schemas: [CUSTOM_ELEMENTS_SCHEMA]  // 允许使用自定义元素
})
export class App {
  protected readonly title = signal('Test');
}
