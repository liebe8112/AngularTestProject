import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectCompComponent } from './subject-comp.component';

describe('SubjectCompComponent', () => {
  let component: SubjectCompComponent;
  let fixture: ComponentFixture<SubjectCompComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SubjectCompComponent]
    });
    fixture = TestBed.createComponent(SubjectCompComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
