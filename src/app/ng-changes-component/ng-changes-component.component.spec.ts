import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgChangesComponentComponent } from './ng-changes-component.component';

describe('NgChangesComponentComponent', () => {
  let component: NgChangesComponentComponent;
  let fixture: ComponentFixture<NgChangesComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NgChangesComponentComponent]
    });
    fixture = TestBed.createComponent(NgChangesComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
