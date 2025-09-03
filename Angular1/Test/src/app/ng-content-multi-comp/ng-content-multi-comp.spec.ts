import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgContentMultiComp } from './ng-content-multi-comp';

describe('NgContentMultiComp', () => {
  let component: NgContentMultiComp;
  let fixture: ComponentFixture<NgContentMultiComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgContentMultiComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgContentMultiComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
