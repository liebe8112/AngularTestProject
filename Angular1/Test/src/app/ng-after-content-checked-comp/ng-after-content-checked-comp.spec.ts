import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgAfterContentCheckedComp } from './ng-after-content-checked-comp';

describe('NgAfterContentCheckedComp', () => {
  let component: NgAfterContentCheckedComp;
  let fixture: ComponentFixture<NgAfterContentCheckedComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgAfterContentCheckedComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgAfterContentCheckedComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
