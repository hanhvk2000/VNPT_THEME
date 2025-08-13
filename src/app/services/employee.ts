import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface Employee {
maNV: string;
  tenNV: string;
  tuoi: number;
  phai: string;
  diaChi: string;
  sdt: string;
  email: string;
  chucVu: string;
  trangThai: string;
}


@Injectable({
  providedIn: 'root'
})
export class Employee {
  
  private apiUrl = 'http://localhost:8080/api/nhanvien'; 
  constructor(private http: HttpClient) {

   }
    getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }
}
