import { Component } from '@angular/core';
import { CommunicationService } from '../../rxjs_subjects/communication.service';

@Component({
  selector: 'app-sender-comp',
  templateUrl: './sender-comp.component.html',
  styleUrls: ['./sender-comp.component.css']
})
export class SenderCompComponent {

  constructor(private communicationService: CommunicationService){
  }

  send(){
    this.communicationService.sendMessage("Hello from subject Sender!");
  }

}
