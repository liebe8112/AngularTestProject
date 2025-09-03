import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputSetterGetterComp } from './input-setter-getter-comp';

describe('InputSetterGetterComp', () => {
  let component: InputSetterGetterComp;
  let fixture: ComponentFixture<InputSetterGetterComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputSetterGetterComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputSetterGetterComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
