import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutputComp } from './output-comp';

describe('OutputComp', () => {
  let component: OutputComp;
  let fixture: ComponentFixture<OutputComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutputComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutputComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
