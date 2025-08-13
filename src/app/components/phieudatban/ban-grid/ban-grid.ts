import { Component, EventEmitter, Output } from '@angular/core';
import { Ban } from '../../../models/ban.model';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-ban-grid',
  standalone: false,
  templateUrl: './ban-grid.html',
  styleUrl: './ban-grid.css'
})
export class BanGrid {
  bans: Ban[] = [];
  THOI_HAN_CHO = 10;       // thời gian chờ (yellow)
  THOI_HAN_SU_DUNG = 30;
  intervalId: any;

  @Output() banDaChon = new EventEmitter<string>();

  constructor(private api: ApiService) {
    // this.bans = this.datBanService.getBans();
  }
  ngOnInit(): void {
    this.loadAllBan();
    this.intervalId = setInterval(() => this.capNhatCountdown(), 1000);
  }
  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
  async loadAllBan() {
    const res = await this.api.getAllBan();
    if (res.code == 1) {
      this.bans = res.data;
    }
    console.log('nv', this.bans)
  }

  capNhatCountdown() {
    const now = Date.now();

    this.bans.forEach(ban => {
      if (ban.expiryTime) {
        const timeLeft = Math.floor((ban.expiryTime - now) / 1000);
        ban.countdown = timeLeft > 0 ? timeLeft : 0;

        // Hết hạn
        if (timeLeft <= 0) {
          if (ban.TrangThai === 'pending') {
            // Chờ hết hạn → bàn trống
            this.traBan(ban);
          } else if (ban.TrangThai === 'booked') {
            // Đã chọn hết hạn → bàn trống
            this.traBan(ban);
          }
        }
      }
    });
  }
  changeStatus(b: Ban) {
    console.log('click', b.TrangThai);
    switch (b.TrangThai) {
      case 'booked':
        b.TrangThai = 'pending';
        break;
      case 'pending':
        b.TrangThai = 'available';
        break;
      case 'available':
        b.TrangThai = 'booked';
        break;
    }
  }

  getStatusClass(status: string): string {
    // console.log('aa',`status-${status}`)
    return `status-${status}`;
  }
  chonBan(ban: Ban, event?: MouseEvent) {
    switch (ban.TrangThai) {
      case 'available':
        if (event?.shiftKey) {
          // Xanh → Cam trực tiếp (giữ Shift khi click)
          ban.TrangThai = 'booked';
          ban.expiryTime = Date.now() + this.THOI_HAN_SU_DUNG * 1000;
        } else {
          // Xanh → Vàng
          ban.TrangThai = 'pending';
          ban.expiryTime = Date.now() + this.THOI_HAN_CHO * 1000;
        }
        break;

      case 'pending':
        // Vàng → Cam
        ban.TrangThai = 'booked';
        ban.expiryTime = Date.now() + this.THOI_HAN_SU_DUNG * 1000;
        break;

      case 'booked':
        // Cam → không đổi (phải gọi traBan mới về xanh)
        break;
    }
  }
  traBan(ban: Ban) {
    // Trả bàn thủ công
    ban.TrangThai = 'available';
    ban.expiryTime = undefined;
    ban.countdown = undefined;
  }
}

