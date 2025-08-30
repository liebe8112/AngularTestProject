import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivateRouteComponent } from './activate-route.component';

describe('ActivateRouteComponent', () => {
  let component: ActivateRouteComponent;
  let fixture: ComponentFixture<ActivateRouteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ActivateRouteComponent]
    });
    fixture = TestBed.createComponent(ActivateRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
