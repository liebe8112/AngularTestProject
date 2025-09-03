import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutPutComp2 } from './out-put-comp2';

describe('OutPutComp2', () => {
  let component: OutPutComp2;
  let fixture: ComponentFixture<OutPutComp2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutPutComp2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutPutComp2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
