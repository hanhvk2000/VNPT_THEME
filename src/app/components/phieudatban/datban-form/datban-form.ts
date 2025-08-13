import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PhieuDatBan } from '../../../models/ban.model';

@Component({
  selector: 'app-datban-form',
  standalone: false,
  templateUrl: './datban-form.html',
  styleUrl: './datban-form.css'
})
export class DatbanForm {
@Input() banDangChon: string = '';
  @Output() onThem = new EventEmitter<PhieuDatBan>();

  thongTin: PhieuDatBan = {
    maKhach:"",
    tenKhach: '',
    ngayDat: '',
    gioDat: '',
    soNguoi: 1,
    ban: '',
    thoiHan:''
  };

  them() {
    this.thongTin.ban = this.banDangChon;
    this.onThem.emit({ ...this.thongTin });
    this.thongTin = { maKhach:"",tenKhach: '', ngayDat: '', gioDat: '', soNguoi: 1, ban: '' , thoiHan: ''};
  }
}

