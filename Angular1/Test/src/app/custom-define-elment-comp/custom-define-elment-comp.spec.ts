import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomDefineElmentComp } from './custom-define-elment-comp';

describe('CustomDefineElmentComp', () => {
  let component: CustomDefineElmentComp;
  let fixture: ComponentFixture<CustomDefineElmentComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomDefineElmentComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomDefineElmentComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
