import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './list-page.html',
  styleUrl: './list-page.css',
})
export class ListPage {
  books: any = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}
  ngOnInit() {
    this.http.get(`http://localhost:3000/books`).subscribe({
      next: (data) => {
        this.books = data;
      },
    });
  }

  delete(id: number) {
    this.http.delete(`http://localhost:3000/books/${id}`).subscribe({
      next: () => {
        this.books = this.books.filter((item: any) => item.id !== id);
      },
    });
  }
}
