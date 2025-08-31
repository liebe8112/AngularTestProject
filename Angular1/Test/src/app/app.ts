import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AuthInterceptor} from './auth-interceptor/auth-interceptor'
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import {HighlightComponent} from './highlight-component/highlight-component'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AuthInterceptor, HighlightComponent],
  templateUrl: './app.html',
   styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Test');
}
