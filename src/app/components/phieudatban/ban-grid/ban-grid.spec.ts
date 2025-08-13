import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BanGrid } from './ban-grid';

describe('BanGrid', () => {
  let component: BanGrid;
  let fixture: ComponentFixture<BanGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BanGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BanGrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
