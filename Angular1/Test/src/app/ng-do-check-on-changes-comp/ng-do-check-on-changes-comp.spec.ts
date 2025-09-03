import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgDoCheckOnChangesComp } from './ng-do-check-on-changes-comp';

describe('NgDoCheckOnChangesComp', () => {
  let component: NgDoCheckOnChangesComp;
  let fixture: ComponentFixture<NgDoCheckOnChangesComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgDoCheckOnChangesComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgDoCheckOnChangesComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
