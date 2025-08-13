import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { ConfirmDeleteService } from '../../services/confirm-delete-service';

@Component({
  selector: 'app-khachhang',
  standalone: false,
  templateUrl: './khachhang.html',
  styleUrl: './khachhang.css'
})
export class Khachhang {
  modalOpen: boolean = false;
  frmKhachHang: FormGroup;
  isEdit = false;
  pageSize: number = 5;
  currentPage: number = 1;
  pagedItems: any[] = [];
  visiblePages: number[] = [];
  danhSachKH: any[] = [];
  danhSachKH_: any[] = [];
  totalItems: number = 0;

  constructor(private auth: AuthService, private api: ApiService, private fb: FormBuilder, private confirmService: ConfirmDeleteService) {
    this.frmKhachHang = this.fb.group({
      maKH: [''],
      tenKH: [''],
      phone: [''],
      addr: [''],
      email: [''],
    });
  }


  // get totalPages(): number {
  //   return Math.ceil(this.employees.length / this.pageSize);
  // }
  ngOnInit(): void {
    this.loadKhachHang();
    this.modalOpen = false;
    // this.updatePagedItems();
  }
  async loadKhachHang() {
    const res = await this.api.getAllKH();
    if (res.code == 1) {
      this.danhSachKH_ = res.data;
      this.totalItems = this.danhSachKH_.length;
      this.updatePageData();
      console.log('total:', this.totalItems);
    }
    console.log('nv', this.danhSachKH_)
  }

  updatePageData() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.danhSachKH = this.danhSachKH_.slice(start, end);
    console.log('pagesize', this.pageSize)
    console.log('currentPage', this.currentPage)
  }
  get totalPages(): number {
    return Math.ceil(this.danhSachKH_.length / this.pageSize);
  }
  onPageChange(event: Event) {
    const page = event as CustomEvent<number>;
    this.currentPage = page.detail;
    this.updatePageData();
  }

  onEdit(item: any) {
    console.log('Sửa', item);
    this.isEdit = true;
    this.modalOpen = true;
    this.frmKhachHang.patchValue({
      maKH: item.MaKH,
      tenKH: item.TenKH,
      phone: item.soDienThoai,
      addr: item.DiaChi,
      email: item.Email,

    });
  }
  async onDelete(item: any) {
    const ok = await this.confirmService.confirm(`Xác nhận xóa ${item.MaKH}?`);
    if (ok) {
      // Gọi API xóa
      console.log('Xóa:', item);
      try {
        const res = await this.api.deleteKhachHang(item.MaKH);
        if (res.code == 1) {
          this.modalOpen = false;
          this.loadKhachHang();
          this.auth.showSuccess(res.message)

        }
      } catch (e) {
        console.log('lỗi', e)
      }
    }

    // console.log('Xóa')

  }
  onAdd() {
    console.log('Thêm');
    this.isEdit = false;
    this.modalOpen = true;
    this.getMaKHNew();
    this.clearForm();
    // this.nhanVien = { ten: '', tuoi: null };

  }
  async luuNhanVien() {
    if (this.isEdit) {
      let maKH = this.frmKhachHang.get('maKH')?.value;
      let tenKH = this.frmKhachHang.get('tenKH')?.value;
      let sdt = this.frmKhachHang.get('phone')?.value;
      let diaChi = this.frmKhachHang.get('addr')?.value;
      let email = this.frmKhachHang.get('email')?.value;

      //  let maNV = this.frmKhachHang.get('ma')?.value;
      try {
        const res = await this.api.updateKhachHang(maKH, tenKH, sdt, diaChi, email);

        if (res.code == 1) {
          console.log('resAdd', res);
          if (res.data) {
            this.modalOpen = false;
            this.loadKhachHang();
          } else
            this.modalOpen = true;
          this.auth.showSuccess(res.message);
        } else {
          console.log('resAdd-', res);
          throw new Error(res.message || 'Có lỗi xảy ra');
        }
      } catch (err: any) {
        // console.log('lỗi', err);
        this.auth.showWarning(err);
      }
    }
    else {
      let maKH = this.frmKhachHang.get('maKH')?.value;
      let tenKH = this.frmKhachHang.get('tenKH')?.value;
      let sdt = this.frmKhachHang.get('phone')?.value;
      let diaChi = this.frmKhachHang.get('addr')?.value;
      let email = this.frmKhachHang.get('email')?.value;

      // console.log(this.isEdit, maNV, tenNV, Tuoi, phai, diaChi, sdt, email, chucVu, trangThai);
      //  let maNV = this.frmKhachHang.get('ma')?.value;
      try {
        const res = await this.api.CreateKhachHang(maKH, tenKH, sdt, diaChi, email);
        console.log('res', res);
        if (res.code == 1) {
          this.modalOpen = false;
          this.loadKhachHang();
          this.auth.showSuccess(res.message);

        }
      } catch (e) {
        console.log('lỗi', e)
      }
    }
  }

  async getMaKHNew() {
    try {
      const res = await this.api.getMaKHMoi();
      console.log('res', res.data)
      if (res.code == 1) {
        this.frmKhachHang.patchValue({ maKH: res.data.maKH });

      }
    } catch (e) {
      console.log('lỗi', e)
    }
  }
  clearForm() {
    this.frmKhachHang.reset(); // reset toàn bộ form
  }

  goToFirst() {
    this.currentPage = 1;
    this.updatePageData();
  }

  goToPrevious() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePageData();
    }
  }

  goToNext() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePageData();
    }
  }

  goToLast() {
    this.currentPage = this.totalPages;
    this.updatePageData();
  }

}
