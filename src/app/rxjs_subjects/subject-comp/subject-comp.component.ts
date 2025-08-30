import { Component , OnInit} from '@angular/core';
import { CommunicationService } from '../communication.service';

@Component({
  selector: 'app-subject-comp',
  templateUrl: './subject-comp.component.html',
  styleUrls: ['./subject-comp.component.css']
})
export class SubjectCompComponent  implements OnInit {
  message!: string;

  constructor(private communicationService: CommunicationService) {}


  ngOnInit() {
    this.communicationService.getMessage().subscribe((message) => {
      this.message = message;
    });
  }


}
