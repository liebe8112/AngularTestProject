import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormArrayComp } from './form-array-comp';

describe('FormArrayComp', () => {
  let component: FormArrayComp;
  let fixture: ComponentFixture<FormArrayComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormArrayComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormArrayComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
