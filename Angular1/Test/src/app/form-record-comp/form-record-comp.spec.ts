import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormRecordComp } from './form-record-comp';

describe('FormRecordComp', () => {
  let component: FormRecordComp;
  let fixture: ComponentFixture<FormRecordComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormRecordComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormRecordComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
