import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGroupComp } from './form-group-comp';

describe('FormGroupComp', () => {
  let component: FormGroupComp;
  let fixture: ComponentFixture<FormGroupComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGroupComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGroupComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
