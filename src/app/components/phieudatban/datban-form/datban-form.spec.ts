import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatbanForm } from './datban-form';

describe('DatbanForm', () => {
  let component: DatbanForm;
  let fixture: ComponentFixture<DatbanForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DatbanForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatbanForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
