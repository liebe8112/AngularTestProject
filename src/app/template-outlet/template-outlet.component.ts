import { Component ,OnInit,ViewChild , TemplateRef, ViewContainerRef} from '@angular/core';


interface User {
  name: string;
  email: string;
  role: 'admin' | 'user';
}


@Component({
  selector: 'app-template-outlet',
  templateUrl: './template-outlet.component.html',
  styleUrls: ['./template-outlet.component.css']
})
export class TemplateOutletComponent implements OnInit{
  @ViewChild('template1') template1!: TemplateRef<any>;
  @ViewChild('template2') template2!: TemplateRef<any>;
  @ViewChild('greetingTemplate') greetingTemplate!: TemplateRef<any>;

  @ViewChild('templateA') templateA!: TemplateRef<any>;
  @ViewChild('templateB') templateB!: TemplateRef<any>;
  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

  selectedTemplate:any;

  constructor(private viewContainerRef: ViewContainerRef){}

  ngOnInit(){

    this.selectedTemplate = Math.random() > 0.5? this.template1:this.template2;
  }

  showTemplate(){
    this.selectedTemplate = Math.random() > 0.5? this.template1:this.template2;
  }

  renderTemplate() {
    this.viewContainerRef.createEmbeddedView(this.greetingTemplate, {
      name: 'Angular',
    });
  }

  showTemplate1(template: string) {
    this.container.clear();
    if (template === 'A') {
      this.container.createEmbeddedView(this.templateA);
    } else if (template === 'B') {
      this.container.createEmbeddedView(this.templateB);
    }
  }

  users: User[] = [
    { name: 'Alice', email: 'alice@example.com', role: 'admin' },
    { name: 'Bob', email: 'bob@example.com', role: 'user' },
    { name: 'Charlie', email: 'charlie@example.com', role: 'user' },
  ];

  selectedTemplate1: 'admin' | 'user' = 'user';

  switchTemplate(template: 'admin' | 'user') {
    this.selectedTemplate1 = template;
  }


}
