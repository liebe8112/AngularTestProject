import { Injectable } from "@angular/core";

@Injectable({
    providedIn:'root'

})
export class Logger{
    logs:string[] = [];
    log(message:string):string{
        this.logs.push(message);
       

        return message;
    }
}