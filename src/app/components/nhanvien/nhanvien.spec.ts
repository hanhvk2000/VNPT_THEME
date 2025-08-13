import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nhanvien } from './nhanvien';

describe('Nhanvien', () => {
  let component: Nhanvien;
  let fixture: ComponentFixture<Nhanvien>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Nhanvien]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nhanvien);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
