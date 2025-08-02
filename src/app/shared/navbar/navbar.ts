import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router,RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  userRole: string[] = [];

  constructor(public auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.userRole = this.auth.getUserRoles();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  isUser(): boolean {
    return this.auth.isUser();
  }

  isAdmin(): boolean {
    return this.auth.isAdmin();
  }

  isAuthenticated(): boolean {
    return this.auth.isAuthenticated();
  }
}