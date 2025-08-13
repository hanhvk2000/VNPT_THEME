import { NgModule, CUSTOM_ELEMENTS_SCHEMA, APP_INITIALIZER } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule,ReactiveFormsModule  } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import {Nhanvien} from './components/nhanvien/nhanvien';
import { Login } from './components/login/login';
import { AppConfigService } from './services/app-config.service';
import { ToastrModule  } from 'ngx-toastr';
import { Dashboard } from './components/dashboard/dashboard';
import { Reports } from './components/reports/reports';
import { Settings } from './components/settings/settings';
import { ConfirmDelete } from './shared/confirm-delete/confirm-delete';
import '@cds/core/pagination/register.js';
import { Ban } from './components/ban/ban';
import { Khachhang } from './components/khachhang/khachhang';
import { Datban } from './components/datban/datban';
import { BanGrid } from './components/phieudatban/ban-grid/ban-grid';
import { DatbanForm } from './components/phieudatban/datban-form/datban-form';
import { DatbanList } from './components/phieudatban/datban-list/datban-list';
import { DatbanPage } from './components/phieudatban/datban-page/datban-page'; 



@NgModule({
  declarations: [
    App,
    Nhanvien,
    Login,
    Dashboard,
    Reports,
    Settings,
    ConfirmDelete,
    Ban,
    Khachhang,
    Datban,
    BanGrid,
    DatbanForm,
    DatbanList,
    DatbanPage
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule ,
     FormsModule,
     ReactiveFormsModule,
     ToastrModule.forRoot({
      timeOut: 2000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      progressBar: true,
      closeButton: true,
    }),
  ],
  providers: [ 
    {
      provide: APP_INITIALIZER,
      useFactory: (appConfigService: AppConfigService) => () => appConfigService.load(),
      deps: [AppConfigService, HttpClient],
      multi: true,
    }
  ],
  bootstrap: [App],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {
 
 }
