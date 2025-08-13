import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Datban } from './datban';

describe('Datban', () => {
  let component: Datban;
  let fixture: ComponentFixture<Datban>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Datban]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Datban);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
