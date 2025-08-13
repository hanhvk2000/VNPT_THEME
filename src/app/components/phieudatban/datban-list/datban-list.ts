import { Component } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { PhieuDatBan } from '../../../models/ban.model';

@Component({
  selector: 'app-datban-list',
  standalone: false,
  templateUrl: './datban-list.html',
  styleUrl: './datban-list.css'
})
export class DatbanList {
  danhSach: PhieuDatBan[] =[];
  pageSize: number = 5;
  currentPage: number = 1;
 constructor(private api: ApiService) {}

//  async get danhSach() {
//     return  await this.api.getAllBan();;
//   }
onEdit(nv:any){

}
onDelete(nv:any){

}
}
