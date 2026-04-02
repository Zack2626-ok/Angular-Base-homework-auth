import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-page',
  imports: [ReactiveFormsModule],
  templateUrl: './add-page.html',
  styleUrl: './add-page.css',
})
export class AddPage {
  addform: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.addform = this.fb.group({
      title: '',
      quantity: 0,
      coverImage: '',
      genre: '',
    });
  }
  onSubmit() {
    console.log(this.addform.value);
    this.http
      .post(`http://localhost:3000/books`, this.addform.value)
      .subscribe({
        next: () => {
          alert('them thanh cong');
        },
        error: () => {
          alert('them that bai');
        },
      });
  }
}
