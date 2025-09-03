import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HighlightDirectiveComp } from './highlight-directive-comp';

describe('HighlightDirectiveComp', () => {
  let component: HighlightDirectiveComp;
  let fixture: ComponentFixture<HighlightDirectiveComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HighlightDirectiveComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HighlightDirectiveComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
