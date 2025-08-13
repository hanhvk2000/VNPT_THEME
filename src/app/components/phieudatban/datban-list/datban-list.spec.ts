import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatbanList } from './datban-list';

describe('DatbanList', () => {
  let component: DatbanList;
  let fixture: ComponentFixture<DatbanList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DatbanList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DatbanList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
