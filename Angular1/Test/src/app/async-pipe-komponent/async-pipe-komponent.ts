import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { DataService } from './async.data.service';


@Component({
  selector: 'app-async-pipe-komponent',
  imports: [CommonModule],
  providers:[DataService],
    standalone: true,
  templateUrl: './async-pipe-komponent.html',
  styleUrl: './async-pipe-komponent.css'
})
export class AsyncPipeKomponent {
    users$!: Observable<any[]>;  // 注意加上 $

    constructor(private dataService: DataService) {}

    ngOnInit() {
    this.users$ = this.dataService.getUsers();
    }
  
}
