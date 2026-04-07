import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      email: '',
      password: '',
      confirmPassword: '',
    });
  }

  onSubmit() {
    if (
      this.registerForm.value.confirmPassword !==
      this.registerForm.value.password
    )
      return alert('mat khau khong giong nhau');
    this.http
      .post(`http://localhost:3000/users`, this.registerForm.value)
      .subscribe({
        next: () => {
          alert('dang ki thanh cong');
          this.router.navigateByUrl('/login');
          this.registerForm.reset();
        },
        error: () => {
          alert('them that bai');
        },
      });
  }
}
