import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputSetGetDemoComponent } from './input-set-get-demo.component';

describe('InputSetGetDemoComponent', () => {
  let component: InputSetGetDemoComponent;
  let fixture: ComponentFixture<InputSetGetDemoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InputSetGetDemoComponent]
    });
    fixture = TestBed.createComponent(InputSetGetDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
