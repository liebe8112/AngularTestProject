import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterfaceComponentComponent } from './interface-component.component';

describe('InterfaceComponentComponent', () => {
  let component: InterfaceComponentComponent;
  let fixture: ComponentFixture<InterfaceComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InterfaceComponentComponent]
    });
    fixture = TestBed.createComponent(InterfaceComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
