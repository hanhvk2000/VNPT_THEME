import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Nhanvien } from './components/nhanvien/nhanvien';
import { Dashboard } from './components/dashboard/dashboard';
import { Reports } from './components/reports/reports';
import { Settings } from './components/settings/settings';
import { AuthGuard } from './services/auth.guard';
import { Ban } from './components/ban/ban';
import { Khachhang } from './components/khachhang/khachhang';
import{Datban} from './components/datban/datban';
import { DatbanPage } from './components/phieudatban/datban-page/datban-page';


const routes: Routes = [
 { path: 'home', component: Dashboard },
  { path: 'nhanvien', component: Nhanvien },
  { path: 'ban', component: Ban },
  { path: 'datban', component: DatbanPage },
  { path: 'khachhang', component: Khachhang },
  { path: 'login', component: Login },
  { path: '', redirectTo: 'login', pathMatch: 'full' },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
