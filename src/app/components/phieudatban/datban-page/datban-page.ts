import { Component } from '@angular/core';
import { PhieuDatBan } from '../../../models/ban.model';

@Component({
  selector: 'app-datban-page',
  standalone: false,
  templateUrl: './datban-page.html',
  styleUrl: './datban-page.css'
})
export class DatbanPage {
  //  banDangChon = '';
  banDangChon: any = null;
  modalDatBanOpen = false;

  constructor() { }

  xuLyChonBan(ban: string) {
    this.banDangChon = ban;
  }

  
  moModalDatBan() {
    this.banDangChon = null; // reset
    this.modalDatBanOpen = true;
  }
  luuPhieu(phieu: any) {
    console.log('Lưu phiếu:', phieu);
    this.modalDatBanOpen = false;
  }

  suaPhieu(phieu: any) {
    this.banDangChon = phieu.ban;
    this.modalDatBanOpen = true;
  }

  xoaPhieu(id: string) {
    console.log('Xóa phiếu:', id);
  }
  them(){
    
  }
}
