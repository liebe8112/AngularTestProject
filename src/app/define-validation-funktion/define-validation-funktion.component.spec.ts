import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefineValidationFUnktionComponent } from './define-validation-funktion.component';

describe('DefineValidationFUnktionComponent', () => {
  let component: DefineValidationFUnktionComponent;
  let fixture: ComponentFixture<DefineValidationFUnktionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DefineValidationFUnktionComponent]
    });
    fixture = TestBed.createComponent(DefineValidationFUnktionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
