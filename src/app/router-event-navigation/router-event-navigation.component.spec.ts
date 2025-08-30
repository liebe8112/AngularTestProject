import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RouterEventNavigationComponent } from './router-event-navigation.component';

describe('RouterEventNavigationComponent', () => {
  let component: RouterEventNavigationComponent;
  let fixture: ComponentFixture<RouterEventNavigationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RouterEventNavigationComponent]
    });
    fixture = TestBed.createComponent(RouterEventNavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
