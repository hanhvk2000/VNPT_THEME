import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatbanPage } from './datban-page';

describe('DatbanPage', () => {
  let component: DatbanPage;
  let fixture: ComponentFixture<DatbanPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DatbanPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatbanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
