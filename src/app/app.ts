import { Component } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // title = 'my-app';
  // fullName = 'hoadv21';

  username: string = '';

  data: any;
  constructor(private router: Router) {
    const data = localStorage.getItem('user');

    if (data) {
      const parsed = JSON.parse(data);
      this.username = parsed.email;
      this.data = parsed;
    }
    console.log(data);
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigateByUrl('/register');
  }
}
