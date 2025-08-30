import { Component } from '@angular/core';
// admin-routing.module.ts
import { RouterModule, Routes } from '@angular/router';
import { HttpClientDemoComponent } from '../http-client-demo/http-client-demo.component';
import { AnimationsComponent } from '../animations/animations.component';
import { NgModule } from '@angular/core';



const routes1: Routes = [
  { path: 'HttpClientDemo', component: HttpClientDemoComponent },
  { path: 'Animation', component: AnimationsComponent },
  // 其他子路由
];


@NgModule({
  imports: [RouterModule.forChild(routes1)],
  exports: [RouterModule]
})
export class RouterComponent {

}


const routes3: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('../app-routing.module').then(m => m.AppRoutingModule)  // 懒加载 AdminModule
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes3)],
  exports: [RouterModule]
})
export class AppRouting3Module { }



