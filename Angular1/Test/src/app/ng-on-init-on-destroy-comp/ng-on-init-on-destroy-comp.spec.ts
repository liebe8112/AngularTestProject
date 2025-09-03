import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgOnInitOnDestroyComp } from './ng-on-init-on-destroy-comp';

describe('NgOnInitOnDestroyComp', () => {
  let component: NgOnInitOnDestroyComp;
  let fixture: ComponentFixture<NgOnInitOnDestroyComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgOnInitOnDestroyComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgOnInitOnDestroyComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
