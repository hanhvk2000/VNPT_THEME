import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Khachhang } from './khachhang';

describe('Khachhang', () => {
  let component: Khachhang;
  let fixture: ComponentFixture<Khachhang>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Khachhang]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Khachhang);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
