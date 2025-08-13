import { Component, OnInit } from '@angular/core';
import { Employee } from '../../services/employee';
import { ApiService } from '../../services/api.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NhanVien } from '../../models/nhanvien.model';
import { ConfirmDeleteService } from '../../services/confirm-delete-service';
// import '@cds/core/global.min.css';

@Component({
  selector: 'app-nhanvien',
  standalone: false,
  templateUrl: './nhanvien.html',
  styleUrl: './nhanvien.css'
})
export class Nhanvien implements OnInit {

  employees: NhanVien[] = [];
  modalOpen: boolean = false;
  frmNhanVien: FormGroup;
  isEdit = false;
  pageSize: number = 5;
  currentPage: number = 1;
  pagedItems: any[] = [];
  visiblePages: number[] = [];
  danhSachNV: any[] = [];
  danhSachNVHienTai: any[] = [];
  totalItems: number = 0;

  constructor(private auth: AuthService, private api: ApiService, private fb: FormBuilder, private confirmService: ConfirmDeleteService) {
    this.frmNhanVien = this.fb.group({
      ma: [''],
      hoten: [''],
      tuoi: [''],
      sex: [''],
      phone: [''],
      addr: [''],
      role: [''],
      status: [''],
      email: [''],
    });
  }


  // get totalPages(): number {
  //   return Math.ceil(this.employees.length / this.pageSize);
  // }
  ngOnInit(): void {
    this.loadNhanVien();
    this.modalOpen = false;
    // this.updatePagedItems();
  }
  async loadNhanVien() {
    const res = await this.api.getAllemployee();
    if (res.code == 1) {
      this.employees = res.data;
      this.totalItems = this.employees.length;
      this.updatePageData();
      console.log('total:', this.totalItems);
    }
    console.log('nv', this.employees)
  }

  updatePageData() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.danhSachNV = this.employees.slice(start, end);
    console.log('pagesize', this.pageSize)
    console.log('currentPage', this.currentPage)
  }
  get totalPages(): number {
    return Math.ceil(this.employees.length / this.pageSize);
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
    this.frmNhanVien.patchValue({
      ma: item.MaNV,
      hoten: item.tennv,
      tuoi: item.Tuoi,
      sex: item.phai,
      addr: item.diachi,
      phone: item.sdt,
      email: item.email,
      role: item.chucvu,
      status: item.trangthai
    });
  }
  async onDelete(item: any) {
    const ok = await this.confirmService.confirm(`Xác nhận xóa ${item.MaNV}?`);
    if (ok) {
      // Gọi API xóa
      console.log('Xóa:', item);
      try {
        const res = await this.api.deleteEmploye(item.MaNV);
        if (res.code == 1) {
          this.modalOpen = false;
          this.loadNhanVien();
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
    this.getMaNVNew();
    this.clearForm();
    // this.nhanVien = { ten: '', tuoi: null };

  }
  async luuNhanVien() {
    if (this.isEdit) {
      let maNV = this.frmNhanVien.get('ma')?.value;
      let tenNV = this.frmNhanVien.get('hoten')?.value;
      let Tuoi = this.frmNhanVien.get('tuoi')?.value;
      let phai = this.frmNhanVien.get('sex')?.value;
      let diaChi = this.frmNhanVien.get('addr')?.value;
      let sdt = this.frmNhanVien.get('phone')?.value;
      let email = this.frmNhanVien.get('email')?.value;
      let chucVu = this.frmNhanVien.get('role')?.value;
      let trangThai = this.frmNhanVien.get('status')?.value;
      //  let maNV = this.frmNhanVien.get('ma')?.value;
      try {
        const res = await this.api.updateEmploye(maNV, tenNV, Tuoi, phai, diaChi, sdt, email, chucVu, trangThai);

        if (res.code == 1) {
          console.log('resAdd', res);
          if (res.data) {
            this.modalOpen = false;
            this.loadNhanVien();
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
      let maNV = this.frmNhanVien.get('ma')?.value;
      let tenNV = this.frmNhanVien.get('hoten')?.value;
      let Tuoi = this.frmNhanVien.get('tuoi')?.value;
      let phai = this.frmNhanVien.get('sex')?.value;
      let diaChi = this.frmNhanVien.get('addr')?.value;
      let sdt = this.frmNhanVien.get('phone')?.value;
      let email = this.frmNhanVien.get('email')?.value;
      let chucVu = this.frmNhanVien.get('role')?.value;
      let trangThai = this.frmNhanVien.get('status')?.value;

      console.log(this.isEdit, maNV, tenNV, Tuoi, phai, diaChi, sdt, email, chucVu, trangThai);
      //  let maNV = this.frmNhanVien.get('ma')?.value;
      try {
        const res = await this.api.CreateEmploye(maNV, tenNV, Tuoi, phai, diaChi, sdt, email, chucVu, trangThai);
        console.log('res', res);
        if (res.code == 1) {
          this.modalOpen = false;
          this.loadNhanVien();
          this.auth.showSuccess(res.message);

        }
      } catch (e) {
        console.log('lỗi', e)
      }
    }
  }

  async getMaNVNew() {
    try {
      const res = await this.api.getMaNhanVienMoi();
      console.log('res', res.data)
      if (res.code == 1) {
        this.frmNhanVien.patchValue({ ma: res.data.maNV });

      }
    } catch (e) {
      console.log('lỗi', e)
    }
  }
  clearForm() {
    this.frmNhanVien.reset(); // reset toàn bộ form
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
