import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommunicationService {
  private subject = new Subject<string>();
  
  sendMessage(message:string)
  {
    this.subject.next(message);
  }

  getMessage(){
    return this.subject.asObservable();
  }

  constructor() { }
}
