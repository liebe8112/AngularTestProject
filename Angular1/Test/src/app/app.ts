import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AuthInterceptor} from './auth-interceptor/auth-interceptor'
import { HTTP_INTERCEPTORS } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AuthInterceptor],
  templateUrl: './app.html',
   styleUrl: './app.css',
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }]
 
})
export class App {
  protected readonly title = signal('Test');
}
