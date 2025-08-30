import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientDemoComponent } from '../http-client-demo/http-client-demo.component';
import { AnimationsComponent } from '../animations/animations.component';
import { NgModule } from '@angular/core';

@Component({
  selector: 'app-activate-route',
  template: `
    <p>用户ID: {{ userId }}</p>
    <p>用户名: {{ userName }}</p>
    <p>当前片段: {{ fragment }}</p>
  `,
  styleUrls: ['./activate-route.component.css']
})
export class ActivateRouteComponent  implements OnInit{
  userId!: string;
  userName!: string;
  fragment!: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
       // 获取路径参数
    this.route.params.subscribe(params => {
      this.userId = params['id'];
    });

    this.userId = this.route.snapshot.params['id'];
    this.userName = this.route.snapshot.queryParams['name'];
    // 获取查询参数
    this.route.queryParams.subscribe(params => {
      this.userName = params['name'];
    });

    // 获取片段
    this.route.fragment.subscribe(fragment => {
      this.fragment = fragment;
    });

    this.route.children.forEach(childRoute=> {
      childRoute.params.subscribe(params =>{
        console.log("child route params: ", params);
      })
    })
  }
}


const routes4 : Routes =[{
  path:'user/:id',
  component:HttpClientDemoComponent,
  children:[{
     path:'profile',
     component: AnimationsComponent
   }]
 
 }];
 
 @NgModule({
   imports: [RouterModule.forRoot(routes4)],
   exports: [RouterModule]
 })
 export class AppRouting4Module { }