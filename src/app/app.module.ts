import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MyComp1Component } from './my-comp1/my-comp1.component';
import { HttpClientModule } from "@angular/common/http";

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChangeStyleComponent } from './MultiComponents/MultiComponents';
import { WelcomePipe } from './MultiComponents/MultiComponents';
import { ExclamationPipe } from './MultiComponents/MultiComponents';
import { HttpComponentDemo } from './MultiComponents/MultiComponents';
import { AnimationsComponent } from './animations/animations.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ViewChildDemoComponent } from './view-child-demo/view-child-demo.component';
import { SvgComponent } from './MultiComponents/MultiComponents';
import { ZippyMultislotComponent } from './MultiComponents/MultiComponents';
import { HostBindingComponent } from './MultiComponents/MultiComponents';
import { HighlightDirective } from './MultiComponents/MultiComponents';
import { MyServiceComponent } from './my-service/my-service.component';
import { InterfaceComponentComponent } from './interface-component/interface-component.component';
import { HttpClientDemoComponent } from './http-client-demo/http-client-demo.component';
import { InputSetGetDemoComponent } from './input-set-get-demo/input-set-get-demo.component';
import { PopupComponent } from './popup/popup.component';
import { PopupService } from './my-service/popup.service';
import { NewCompComponent } from './new-comp/new-comp.component';
import { SetAttrComponent } from './set-attr/set-attr.component';
import { AnimateCComponent } from './animate-c/animate-c.component';
import { MyComp2Component } from './my-comp2/my-comp2.component';
import { DynamicComponent } from './dynamic/dynamic.component';
import { ParentComponent } from './dynamic/dynamic.component';
import { RouterComponent } from './router/router.component';
import { AppRouting3Module } from './router/router.component';
import { Form2Component } from './form2/form2.component';
import { Form3Component } from './form3/form3.component';
import { TemplateOutletComponent } from './template-outlet/template-outlet.component';
import { ObservableComponent } from './observable/observable.component';
import { AfterContentInitCompComponent } from './after-content-init-comp/after-content-init-comp.component';
import { ConditionalContentComponent } from './conditional-content/conditional-content.component';
import { DefineValidationFUnktionComponent } from './define-validation-funktion/define-validation-funktion.component';
import { AppRouting4Module } from './activate-route/activate-route.component';
import { ActivateRouteComponent } from './activate-route/activate-route.component';
import { ContentChildComponent } from './content-child/content-child.component';
import {ProjectedComponent} from './content-child/content-child.component';

import { ButtonComponent } from './Directive/button/button.component';
import { NgChangesComponentComponent } from './ng-changes-component/ng-changes-component.component';
import { UserListComponent } from './user-list/user-list.component';
import { SubjectCompComponent } from './rxjs_subjects/subject-comp/subject-comp.component';
import { SenderCompComponent } from './rxjs_subjects/sender-comp/sender-comp.component';
import { RouterEventNavigationComponent } from './router-event-navigation/router-event-navigation.component';
import { DashboardComponent } from './MultiRouter/dashboard/dashboard.component';
import { OverviewComponent } from './MultiRouter/overview/overview.component';
import { DetailsComponent } from './MultiRouter/details/details.component';

import {AppRouting5Module} from './MultiRouter/app-routing5/app-routing5.module'



@NgModule({
  declarations: [
    AppComponent,
    MyComp1Component,
    ChangeStyleComponent,
    WelcomePipe,
    ExclamationPipe,
    AnimationsComponent,
    ViewChildDemoComponent,
    SvgComponent,
    ZippyMultislotComponent,
    HostBindingComponent,
    HighlightDirective,
    MyServiceComponent,
    InterfaceComponentComponent,
    HttpClientDemoComponent,
    InputSetGetDemoComponent,
    PopupComponent,
    NewCompComponent,
    SetAttrComponent,
    AnimateCComponent,
    MyComp2Component,
    DynamicComponent,
    ParentComponent,
    Form2Component,
    Form3Component,
    TemplateOutletComponent,
    ObservableComponent,
    AfterContentInitCompComponent,
    ConditionalContentComponent,
    DefineValidationFUnktionComponent,
    ActivateRouteComponent,
    ContentChildComponent,
    ProjectedComponent,
    ButtonComponent,
    NgChangesComponentComponent,
    UserListComponent,
    SubjectCompComponent,
    SenderCompComponent,
    RouterEventNavigationComponent,
    DashboardComponent,
    OverviewComponent,
    DetailsComponent
 
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterComponent,
    AppRouting3Module,
    AppRouting4Module,
    AppRouting5Module
  ],
  providers: [HttpComponentDemo,PopupService],
  bootstrap: [AppComponent]
})
export class AppModule { }
