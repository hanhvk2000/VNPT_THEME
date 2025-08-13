import { Injectable } from '@angular/core';
import axios from 'axios';
import { AppConfigService } from './app-config.service';
import { AuthService } from './auth.service';

const DEFAULT_REQUEST_TIMEOUT = 40000;
@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private axiosCaller: any;

  constructor(private appConfig: AppConfigService, private auth: AuthService) {
    this.axiosCaller = axios.create({
      baseURL: this.appConfig.apiEndPoint,
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
      timeout: DEFAULT_REQUEST_TIMEOUT,
    });
    console.log('dssg', this.appConfig.apiEndPoint, this.axiosCaller)
  }

  private authUrls = {
    login: '/auth/login',
    logout: '/auth/logout',
    resetPassword: '/auth/user/{1}/reset-password',
    verifyOtp: '/auth/verify-otp',
  };
  private NhanVienUrls = {
    getAll: '/auth/nhanvien',
    commonById: '/auth/nhanvien/{1}',
    common: '/auth/nhanvien',
    getMaNVNew: '/auth/max-maNV',
  };
   private BanUrls = {
    getAll: '/auth/ban',
    commonById: '/auth/ban/{1}',
    common: '/auth/ban',
    getMaBanNew: '/auth/max-maBan',
  };
  private LoaiBanUrls = {
    getAll: '/auth/loaiban',
    commonById: '/auth/loaiban/{1}',
    common: '/auth/loaiban',
    getMaLoaiBanNew: '/auth/max-maLoaiBan',
  };

  private KhachHangUrls = {
    getAll: '/auth/khachhang',
    commonById: '/auth/khachhang/{1}',
    common: '/auth/khachhang',
    getMaKHNew: '/auth/max-maKH',
  };

  public async login(username: string, password: string) {
    const data = {
      username,
      password
    };
    const result = await this.post(this.authUrls.login, data, '');
    return result.data;
  }
  public async getAllemployee() {
    const result = await this.get(this.NhanVienUrls.getAll);
    return result.data;
  }

   public async CreateEmploye(
      MaNV: string,
      tennv: string,
      Tuoi:number,
      phai:string,
      diachi:string,
      sdt:string,
      email:string,
      chucvu:string,
      trangthai:string

  ) {
    const data = {
      MaNV,
      tennv,
      Tuoi,
      phai,
      diachi,
      sdt,
      email,
      chucvu,
      trangthai
    };
    const url = this.generateUrlWithParams(this.NhanVienUrls.common, data);
     console.log('result',url)
    const result = await this.post(url, data);
   
    return result.data;
  }

  public async updateEmploye(
      MaNV: string,
      tennv: string,
      Tuoi:number,
      phai:string,
      diachi:string,
      sdt:string,
      email:string,
      chucvu:string,
      trangthai:string

  ) {
    const data = {
      MaNV,
      tennv,
      Tuoi,
      phai,
      diachi,
      sdt,
      email,
      chucvu,
      trangthai
    };
    const url = this.generateUrlWithParams(this.NhanVienUrls.commonById, MaNV);
    const result = await this.put(url, data);
    return result.data;
  }
  public async getMaNhanVienMoi() {
    const result = await this.get(this.NhanVienUrls.getMaNVNew);
    return result.data;
  }

   public async deleteEmploye(maNV: string) {
    const url = this.generateUrlWithParams(this.NhanVienUrls.commonById, maNV);
    const result = await this.delete(url);

    return result.data;
  }
// ===================================================================

 public async getAllLoaiBan() {
    const result = await this.get(this.LoaiBanUrls.getAll);
    return result.data;
  }

// =========================================================================
   public async getAllBan() {
    const result = await this.get(this.BanUrls.getAll);
    return result.data;
  }

   public async CreateBan(
      maBan: string,
      tenBan: string,
      loaiBan:string,
      trangThai:string

  ) {
    const data = {
      maBan,
      tenBan,
      loaiBan,
      trangThai
    };
    const url = this.generateUrlWithParams(this.BanUrls.common, data);
    //  console.log('result',url)
    const result = await this.post(url, data);
   
    return result.data;
  }

  public async updateBan(
      maBan: string,
      tenBan: string,
      loaiBan:string,
      trangThai:string

  ) {
    const data = {
     maBan,
      tenBan,
      loaiBan,
      trangThai
    };
    const url = this.generateUrlWithParams(this.BanUrls.commonById, maBan);
    const result = await this.put(url, data);
    return result.data;
  }
  public async getMaBanMoi() {
    const result = await this.get(this.BanUrls.getMaBanNew);
    return result.data;
  }

   public async deleteBan(maBan: string) {
    const url = this.generateUrlWithParams(this.BanUrls.commonById, maBan);
    const result = await this.delete(url);

    return result.data;
  }
// / =========================================================================
   public async getAllKH() {
    console.log('getall');
    const result = await this.get(this.KhachHangUrls.getAll);
    return result.data;
  }

   public async CreateKhachHang(
      maKH: string,
      tenKH: string,
      soDT :string,
      diaChi:string,
      email:string

  ) {
    const data = {
      maKH,
      tenKH,
      soDT ,
      diaChi,
      email
    };
    const url = this.generateUrlWithParams(this.KhachHangUrls.common, data);
    //  console.log('result',url)
    const result = await this.post(url, data);
   
    return result.data;
  }

  public async updateKhachHang(
      maKH: string,
      tenKH: string,
      soDT :string,
      diaChi:string,
      email:string

  ) {
    const data = {
      maKH,
      tenKH,
      soDT ,
      diaChi,
      email
    };
    const url = this.generateUrlWithParams(this.KhachHangUrls.commonById, maKH);
    const result = await this.put(url, data);
    return result.data;
  }
  public async getMaKHMoi() {
    const result = await this.get(this.KhachHangUrls.getMaKHNew);
    return result.data;
  }

   public async deleteKhachHang(maKH: string) {
    console.log(maKH)
    const url = this.generateUrlWithParams(this.KhachHangUrls.commonById, maKH);
    const result = await this.delete(url);

    return result.data;
  }

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async get(url: string, query: any = null) {
    if (query) {
      console.log('query', query)
      url += this.generateQueryString(query);
    }
    // console.log('qqq', url, query)
    return await this.axiosCaller.get(url, this.getBearerHeader());
  }

  /**
   * @param url {string}
   * @param data {any} { key1: value1, key2: value2, ... }
   * @param needToken {boolean} Send bearer token along with the request? Default: true
   * @returns Response body.
   */
  private async post(url: string, data: any, token: string = '') {
    return await this.axiosCaller.post(url, data, this.getBearerHeader(token));
  }

  /**
   * @param url {string}
   * @param data {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async put(url: string, data: any) {
    return await this.axiosCaller.put(url, data, this.getBearerHeader());
  }

  /**
   * @param url {string}
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Response body.
   */
  private async delete(url: string, query: any = null) {
    if (query) {
      url += this.generateQueryString(query);
    }

    return await this.axiosCaller.delete(url, this.getBearerHeader());
  }

  /**
   * Generate axios headers' config.
   *
   * @param token {string}
   * @returns Axios headers' config if token is not passed or passed as a not empty string.
   * Otherwise, an empty string token mean no header config.
   */
  private getBearerHeader(token: string = '') {
    if (token === '') {
      return undefined;
    }

    return {
      headers: {
        authorization: `Bearer ${token || this.auth.userInfo.token}`,
      }
    };
  }

  /**
   * @param query {any} { key1: value1, key2: value2, ... }
   * @returns Query string `?key1=value1&key2=value2...`
   */
  private generateQueryString(query: any): string {
    const queryArr = [];

    for (const key of Object.keys(query)) {
      if (query[key] !== undefined && query[key] !== null && query[key].toString().trim() !== '') {
        queryArr.push(`${key}=${encodeURIComponent(query[key].toString())}`);
      }
    }

    return '?' + queryArr.join('&');
  }

  /**
   * 1st placeholder in the url will be replaced by the 1st param, 2nd with 2nd, and so on...
   *
   * @param url {string} Url with placeholders: {1}, {2}, ...
   * @param params {any[]}
   * @returns Parameterized url
   */
  private generateUrlWithParams(url: string, ...params: any[]) {
    for (let i = 0; i < params.length; i++) {
      const regExp = new RegExp(`\\{${i + 1}\\}`);
      url = url.replace(regExp, encodeURIComponent(params[i].toString()));
    }

    return url;
  }

}
