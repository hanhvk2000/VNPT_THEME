import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Ban } from '../../models/ban.model';

@Component({
  selector: 'app-datban',
  standalone: false,
  templateUrl: './datban.html',
  styleUrl: './datban.css'
})
export class Datban {
form = {
    tenKhachHang: '',
    ngayDat: '',
    gioDat: '',
    soNguoi: 1
  };

  listBan: Ban[] = [
    { MaBan: 'B01', TenBan: 'Bàn 1', LoaiBan : 'LB01', TrangThai: 'chuadat' },
    { MaBan: 'B02', TenBan: 'Bàn 2', LoaiBan : 'LB02',TrangThai: 'dadat' },
    { MaBan: 'B03', TenBan: 'Bàn 3', LoaiBan : 'LB01',TrangThai: 'pending' },
    { MaBan: 'B04', TenBan: 'Bàn 4', LoaiBan : 'LB02',TrangThai: 'chuadat' },
    { MaBan: 'B05', TenBan: 'Bàn 5', LoaiBan : 'LB01',TrangThai: 'chuadat' }
  ];

  selectedTableIds: string[] = [];

  toggleSelect(ban: Ban) {
    if (ban.TrangThai !== 'chuadat') return;

    const idx = this.selectedTableIds.indexOf(ban.MaBan);
    if (idx >= 0) {
      this.selectedTableIds.splice(idx, 1);
    } else {
      this.selectedTableIds.push(ban.MaBan);
    }
  }

  isSelected(ban: Ban): boolean {
    return this.selectedTableIds.includes(ban.MaBan);
  }

  submit() {
    const data = {
      ...this.form,
      selectedTables: this.selectedTableIds
    };
    console.log('Dữ liệu đặt bàn:', data);
    alert('Phiếu đặt bàn đã được gửi!');
  }
}