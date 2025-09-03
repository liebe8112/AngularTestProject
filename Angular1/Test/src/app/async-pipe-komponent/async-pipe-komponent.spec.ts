import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsyncPipeKomponent } from './async-pipe-komponent';

describe('AsyncPipeKomponent', () => {
  let component: AsyncPipeKomponent;
  let fixture: ComponentFixture<AsyncPipeKomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsyncPipeKomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsyncPipeKomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
