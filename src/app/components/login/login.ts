import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
// loginForm: FormGroup;
 username = '';
  password = '';
  errorMessage = '';
  constructor(private http: HttpClient, private router: Router
    ,private toastr: ToastrService,private api: ApiService,) {
    // this.loginForm = this.fb.group({
    //   email: ['', [Validators.required]],
    //   password: ['', [Validators.required]]
    // });
  }

  public async onLogin() {
    const body = {
      username: this.username,
      password: this.password,
    };
    // const { email, password } = this.loginForm.value;
    // this.http.post<any>('http://localhost:8080/api/auth/login', body)
    //   .subscribe({
    //     next: (res) => {
    //       localStorage.setItem('token', res.token);
    //       alert('Đăng nhập thành công!');
    //       this.router.navigate(['/nhanvien']);
    //     },
    //     error: (err) => {
    //       alert('Đăng nhập thất bại!');
    //       console.error(err);
    //     }
    //   });
 if (this.username.trim() === '') {
      this.showWarning('Chưa nhập tên đăng nhập.');
      // setTimeout(() => {
      //   this.usernameInputElement.nativeElement.focus();
      // }, 0);
      return;
    }

    if (this.password === '') {
      this.showWarning('Chưa nhập mật khẩu.');
      // setTimeout(() => {
      //   this.passwordInputElement.nativeElement.focus();
      // }, 0);
      return;
    }

    // this.showSpinner();

    try {
      const res = await this.api.login(this.username, this.password);
      // this.hideSpinner();
      if (res.code === 1) {
        this.showSuccess('Mã xác thực OTP đã được gửi đến số điện thoại của bạn.');
        localStorage.setItem('token', res.data.token);
        this.router.navigate(['/home']);
        // this.showOtp = true;

        // setTimeout(() => {
        //   this.otpInputElement.nativeElement.focus();
        // }, 0);
      } else {
        this.showError('Đăng nhập không thành công.');
      }
    } catch (err) {
      console.error('Login error:', err);
      // this.hideSpinner();
      this.showError('Đăng nhập không thành công.');
    }


  }
   private showSuccess(text: string) {
    this.toastr.success(text, 'Thông báo', { positionClass: 'toast-bottom-left' });
  }

  private showError(text: string) {
    this.toastr.error(text, 'Lỗi', { positionClass: 'toast-bottom-left' });
  }

  private showWarning(text: string) {
    this.toastr.warning(text, 'Thông báo', { positionClass: 'toast-bottom-left' });
  }
}
 