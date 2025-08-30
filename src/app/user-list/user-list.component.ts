import { Component, OnInit } from '@angular/core';
import { DataServiceService } from '../service/data-service.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit{

    users:string[] = [];
    constructor(private dataService: DataServiceService){}

    ngOnInit(): void {
      this.dataService.getUsers().subscribe(data=>{
        this.users = data;
      });
    }

}
