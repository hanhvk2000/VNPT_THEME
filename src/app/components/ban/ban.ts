import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ConfirmDeleteService } from '../../services/confirm-delete-service';

@Component({
  selector: 'app-ban',
  standalone: false,
  templateUrl: './ban.html',
  styleUrl: './ban.css'
})
export class Ban {
  ban: Ban[] = [];
  modalOpen: boolean = false;
  frmBan: FormGroup;
  isEdit = false;
  pageSize: number = 5;
  currentPage: number = 1;
  pagedItems: any[] = [];
  visiblePages: number[] = [];
  danhSachBan: any[] = [];
  loaiBan: any[] = [];
  totalItems: number = 0;

constructor(private auth: AuthService, private api: ApiService, private fb: FormBuilder, private confirmService: ConfirmDeleteService) {
    this.frmBan = this.fb.group({
      maBan: [''],
      tenBan: [''],
      loaiBan: [''],
      status: [''],
     });
  }


ngOnInit(): void {
    this.loadAllBan();
    this.loadAllLoaiBan();
    this.modalOpen = false;
    // this.updatePagedItems();
  }

  async loadAllBan() {
    const res = await this.api.getAllBan();
    if (res.code == 1) {
      this.ban = res.data;
      this.totalItems = this.ban.length;
      this.updatePageData();
      console.log('total:', this.ban);
    }
    console.log('nv', this.ban)
  }
  async loadAllLoaiBan() {
    const res = await this.api.getAllLoaiBan();
    if (res.code == 1) {
      this.loaiBan = res.data;
     
    }
    console.log('nv', this.ban)
  }

  updatePageData() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.danhSachBan = this.ban.slice(start, end);
    console.log('pagesize', this.pageSize)
    console.log('currentPage', this.currentPage)
  }
  get totalPages(): number {
    return Math.ceil(this.ban.length / this.pageSize);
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
    this.frmBan.patchValue({
      maBan: item.MaBan,
      tenBan: item.TenBan,
      loaiBan: item.MaLoai,
      status: item.TrangThai
    });
  }
  async onDelete(item: any) {
    const ok = await this.confirmService.confirm(`Xác nhận xóa ${item.MaBan}?`);
    if (ok) {
      // Gọi API xóa
      console.log('Xóa:', item);
      try {
        const res = await this.api.deleteBan(item.MaBan);
        if (res.code == 1) {
          this.modalOpen = false;
          this.loadAllBan();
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
    this.getMaBanNew();
    this.clearForm();
    // this.nhanVien = { ten: '', tuoi: null };

  }
  async luuNhanVien() {
    if (this.isEdit) {
      let maBan = this.frmBan.get('maBan')?.value;
      let tenBan = this.frmBan.get('tenBan')?.value;
      let loaiBan = this.frmBan.get('loaiBan')?.value;
      let trangThai = this.frmBan.get('status')?.value;
      //  let maNV = this.frmNhanVien.get('ma')?.value;
      try {
        const res = await this.api.updateBan(maBan, tenBan, loaiBan, trangThai);

        if (res.code == 1) {
          console.log('resAdd', res);
          if (res.data) {
            this.modalOpen = false;
            this.loadAllBan();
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
        let maBan = this.frmBan.get('maBan')?.value;
      let tenBan = this.frmBan.get('tenBan')?.value;
      let loaiBan = this.frmBan.get('loaiBan')?.value;
      let trangThai = this.frmBan.get('status')?.value;

      // console.log(this.isEdit, maNV, tenNV, Tuoi, phai, diaChi, sdt, email, chucVu, trangThai);
      //  let maNV = this.frmNhanVien.get('ma')?.value;
      try {
        const res = await this.api.CreateBan(maBan, tenBan, loaiBan, trangThai);
        console.log('res', res);
        if (res.code == 1) {
          this.modalOpen = false;
          this.loadAllBan();
          this.auth.showSuccess(res.message);
        }
      } catch (e) {
        console.log('lỗi', e)
      }
    }
  }

  async getMaBanNew() {
    try {
      const res = await this.api.getMaBanMoi();
      console.log('res', res.data)
      if (res.code == 1) {
        this.frmBan.patchValue({ maBan: res.data.maBan });
      }
    } catch (e) {
      console.log('lỗi', e)
    }
  }
  clearForm() {
    this.frmBan.reset(); // reset toàn bộ form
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
