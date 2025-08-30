import { Component, OnInit } from '@angular/core';
import { Router, Event, NavigationStart, NavigationEnd, NavigationError, NavigationCancel } from '@angular/router';


@Component({
  selector: 'app-router-event-navigation',
  templateUrl: './router-event-navigation.component.html',
  styleUrls: ['./router-event-navigation.component.css']
})
export class RouterEventNavigationComponent implements OnInit {

  loading = true;
  routerEventInfo = "";

  constructor(private router: Router) {}

  ngOnInit() {
    // 订阅路由事件
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationStart) {
        // 导航开始时
        this.loading = true;
        this.routerEventInfo = ''+ event
       
      }

      if (event instanceof NavigationEnd) {
        // 导航成功结束时
        this.loading = false;
        this.routerEventInfo = ''+ event
        //console.log('NavigationEnd:', event);
      }

      if (event instanceof NavigationCancel) {
        // 导航被取消时
        this.loading = false;
        this.routerEventInfo = ''+ event
        //console.log('NavigationCancel:', event);
      }

      if (event instanceof NavigationError) {
        // 导航发生错误时
        this.loading = false;
        this.routerEventInfo = ''+ event
       // console.log('NavigationError:', event);
      }
    });
  }


}
