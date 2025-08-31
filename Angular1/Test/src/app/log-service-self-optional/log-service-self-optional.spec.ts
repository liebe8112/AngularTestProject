import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogServiceSelfOptional } from './log-service-self-optional';

describe('LogServiceSelfOptional', () => {
  let component: LogServiceSelfOptional;
  let fixture: ComponentFixture<LogServiceSelfOptional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogServiceSelfOptional]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogServiceSelfOptional);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
