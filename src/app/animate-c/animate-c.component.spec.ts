import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimateCComponent } from './animate-c.component';

describe('AnimateCComponent', () => {
  let component: AnimateCComponent;
  let fixture: ComponentFixture<AnimateCComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AnimateCComponent]
    });
    fixture = TestBed.createComponent(AnimateCComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
