import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataServiceService {

  constructor() { }

  getUsers(): Observable<string[]> {
    const users =["John", "Jane", "DOe", "XIXIN","Marken"];
    return of(users);
  }
}
