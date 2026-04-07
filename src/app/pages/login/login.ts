import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: '',
      password: '',
    });
  }

  ngOnInit() {
    const data = localStorage.getItem('user');
    if (data) {
      alert('daco tai khoan ko the dang nhap');
      this.router.navigateByUrl('/list');
    }
  }

  onSubmit() {
    this.http
      .post<any>(`http://localhost:3000/login`, this.loginForm.value)
      .subscribe({
        next: (res) => {
          // alert('dang nhap thang cong');
          localStorage.setItem('token', res.accessToken);
          localStorage.setItem('user', JSON.stringify(res.user));
          this.router.navigateByUrl('/list');
        },
        error: () => {
          alert('them that bai');
        },
      });
  }
}
