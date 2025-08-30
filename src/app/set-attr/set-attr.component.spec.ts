import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetAttrComponent } from './set-attr.component';

describe('SetAttrComponent', () => {
  let component: SetAttrComponent;
  let fixture: ComponentFixture<SetAttrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SetAttrComponent]
    });
    fixture = TestBed.createComponent(SetAttrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
