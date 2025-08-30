import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { OverviewComponent } from '../overview/overview.component';
import { DetailsComponent } from '../details/details.component';



const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      {
        path: 'overview', // 嵌套的子路由
        component: OverviewComponent,
      },
      {
        path: 'details',  // 另一个嵌套的子路由
        component: DetailsComponent,
      },
      {
        path: '', // 默认显示的子路由（当访问 /dashboard 时自动跳转）
        redirectTo: 'overview',
        pathMatch: 'full',
      },
    ],
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }, // 根路径重定向
  { path: '**', redirectTo: '/dashboard' }, // 404 重定向
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRouting5Module { }
