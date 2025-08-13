import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ban } from './ban';

describe('Ban', () => {
  let component: Ban;
  let fixture: ComponentFixture<Ban>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ban]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ban);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
