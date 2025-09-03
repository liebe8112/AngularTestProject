import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgAterContentInitComp } from './ng-ater-content-init-comp';

describe('NgAterContentInitComp', () => {
  let component: NgAterContentInitComp;
  let fixture: ComponentFixture<NgAterContentInitComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgAterContentInitComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgAterContentInitComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
