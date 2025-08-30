import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SenderCompComponent } from './sender-comp.component';

describe('SenderCompComponent', () => {
  let component: SenderCompComponent;
  let fixture: ComponentFixture<SenderCompComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SenderCompComponent]
    });
    fixture = TestBed.createComponent(SenderCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
