import { ChangeDetectorRef, Component } from '@angular/core';
import { throwIfEmpty } from 'rxjs';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';

@Component({
  selector: 'app-change-detector-ref-comp',
  imports: [],
  templateUrl: './change-detector-ref-comp.html',
  styleUrl: './change-detector-ref-comp.css'
})
export class ChangeDetectorRefComp {

    message = "初始值";

    constructor(private cdr:ChangeDetectorRef){}
    
    ngOnInit(){

     // this.cdr.detach();
     
     let dateTime = new Date()

      setInterval(() => {
        this.message = "3 秒后修改值";
        this.cdr.detectChanges();
        this.updateMessage(dateTime);
      }, 3000)
    }

    updateMessage(time: Date){
      this.message = "内容已经跟新";
      this.message = this.message + " " + time.getDate()+" "+time.getHours() + ":" + time.getMinutes() + ":" +time.getSeconds();
      this.cdr.markForCheck();
    }

}
