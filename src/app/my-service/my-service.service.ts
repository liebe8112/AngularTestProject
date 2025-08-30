import { Injectable } from '@angular/core';
import { Logger } from './logger';

@Injectable({
  providedIn: 'root'
})
export class MyServiceService {

  constructor(private logger:Logger) { }

  getHerores():string{
    let result = this.logger.log("my-service.services => Getting heroes....");
    return result;
    
  }
}
