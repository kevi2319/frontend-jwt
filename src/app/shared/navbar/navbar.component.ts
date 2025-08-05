import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { UserDTO } from 'src/app/models/auth.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  user: UserDTO | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.authService.getCurrentUser().subscribe(user => {
        this.user = user;
      });
    }
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }

  isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }
}
