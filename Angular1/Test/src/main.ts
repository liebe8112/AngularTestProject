import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { createCustomElement } from '@angular/elements';
import { App } from './app/app';
import {CustomDefineElmentComp } from './app/custom-define-elment-comp/custom-define-elment-comp'

bootstrapApplication(App, appConfig)
 .then(appRef => {
    // 用 Angular 提供的 createCustomElement 包装
    const helloElement = createCustomElement(CustomDefineElmentComp, {
      injector: appRef.injector
    });
    // 注册成 Web Component
    if (!customElements.get('hello-element')) {
      customElements.define('hello-element', helloElement);
    }
  })
  .catch((err) => console.error(err));
