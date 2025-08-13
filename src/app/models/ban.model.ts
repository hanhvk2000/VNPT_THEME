export interface Ban {
  MaBan: string;
  TenBan: string;
  LoaiBan: string;
  TrangThai: string;
  expiryTime?: number; // Thời gian hết hạn (timestamp)
  countdown?: number; 
}
export interface PhieuDatBan {
  maKhach:string;
  tenKhach: string;
  ngayDat: string;
  gioDat: string;
  soNguoi: number;
  ban: string;
  thoiHan: string
}