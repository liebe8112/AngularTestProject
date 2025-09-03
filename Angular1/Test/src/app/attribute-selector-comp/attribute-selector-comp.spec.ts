import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttributeSelectorComp } from './attribute-selector-comp';

describe('AttributeSelectorComp', () => {
  let component: AttributeSelectorComp;
  let fixture: ComponentFixture<AttributeSelectorComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttributeSelectorComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttributeSelectorComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
