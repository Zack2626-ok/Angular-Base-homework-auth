import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-page',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-page.html',
  styleUrl: './edit-page.css',
})
export class EditPage {
  id: any;
  editForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.editForm = this.fb.group({
      title: '',
      quantity: 0,
      coverImage: '',
      genre: '',
    });
  }
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      console.log('id co ton tai', this.id);
      this.http.get(`http://localhost:3000/books/${this.id}`).subscribe({
        next: (data: any) => {
          this.editForm.patchValue(data);
        },
      });
    }
  }

  submitForm() {
    if (!this.id) return;
    const data = this.editForm.value;

    // 4. Gọi API update
    this.http.put(`http://localhost:3000/books/${this.id}`, data).subscribe({
      next: () => {
        this.router.navigateByUrl('/list');
        alert('sua thanh cong');
      },
      error: () => {
        alert('sua that bai');
      },
    });
  }
}
