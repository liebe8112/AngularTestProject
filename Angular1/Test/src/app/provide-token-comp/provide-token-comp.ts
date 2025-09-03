import { Component, Inject } from '@angular/core';
import {API_URL  } from './tokens'
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-provide-token-comp',
  imports: [CommonModule],
  templateUrl: './provide-token-comp.html',
  styleUrl: './provide-token-comp.css',
  providers:[
     { provide: API_URL, useValue: 'https://jsonplaceholder.typicode.com' }
  ]
})
export class ProvideTokenComp {

   users$!: Observable<any>; 

   constructor(private http: HttpClient, @Inject(API_URL) public apiUrl: string) {}

   SetUsers() {
     this.users$ =this.http.get(`${this.apiUrl}/users`);
  }

  ngOnInit() {
    this.SetUsers();
 }

}
