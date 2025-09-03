import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeDetectorRefComp } from './change-detector-ref-comp';

describe('ChangeDetectorRefComp', () => {
  let component: ChangeDetectorRefComp;
  let fixture: ComponentFixture<ChangeDetectorRefComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeDetectorRefComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangeDetectorRefComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
