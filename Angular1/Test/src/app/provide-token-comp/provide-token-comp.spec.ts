import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvideTokenComp } from './provide-token-comp';

describe('ProvideTokenComp', () => {
  let component: ProvideTokenComp;
  let fixture: ComponentFixture<ProvideTokenComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProvideTokenComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProvideTokenComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
