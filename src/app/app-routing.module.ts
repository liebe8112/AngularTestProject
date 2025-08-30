import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MyComp1Component } from './my-comp1/my-comp1.component';
import { AnimationsComponent } from './animations/animations.component';
import { ViewChildDemoComponent } from './view-child-demo/view-child-demo.component';

const routes: Routes = [
  { path: "", component: MyComp1Component },
  { path: "Aimation", component: AnimationsComponent },
  { path: "ViewChild", component: ViewChildDemoComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }



