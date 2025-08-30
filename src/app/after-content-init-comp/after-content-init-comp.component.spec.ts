import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfterContentInitCompComponent } from './after-content-init-comp.component';

describe('AfterContentInitCompComponent', () => {
  let component: AfterContentInitCompComponent;
  let fixture: ComponentFixture<AfterContentInitCompComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AfterContentInitCompComponent]
    });
    fixture = TestBed.createComponent(AfterContentInitCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
