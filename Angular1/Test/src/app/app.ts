import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AuthInterceptor} from './auth-interceptor/auth-interceptor'
import {HighlightDirective } from './directive/host-listener'
import {HighlightComponent} from './highlight-component/highlight-component'
import {LogServiceSelfOptional } from './log-service-self-optional/log-service-self-optional'
import {AnimationsComponent } from './animations-component/animations-component'


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AuthInterceptor, HighlightComponent, HighlightDirective,
    LogServiceSelfOptional, AnimationsComponent],
  templateUrl: './app.html',
   styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Test');
}
