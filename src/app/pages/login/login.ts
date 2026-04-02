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

  onSubmit() {
    this.http
      .post(`http://localhost:3000/users`, this.loginForm.value)
      .subscribe({
        next: (data) => {
          alert('them thanh cong');
          this.router.navigateByUrl('/login');
          this.loginForm.reset();
        },
        error: () => {
          alert('them that bai');
        },
      });
  }
}
