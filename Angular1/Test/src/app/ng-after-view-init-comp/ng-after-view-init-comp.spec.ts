import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgAfterViewInitComp } from './ng-after-view-init-comp';

describe('NgAfterViewInitComp', () => {
  let component: NgAfterViewInitComp;
  let fixture: ComponentFixture<NgAfterViewInitComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgAfterViewInitComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgAfterViewInitComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
