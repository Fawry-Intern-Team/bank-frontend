import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../models/user.model';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8085/api/v1/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ) {
    this.initializeUser();
  }

  private initializeUser(): void {
    if (this.tokenService.isTokenValid()) {
      const username = this.tokenService.getUsername();
      const roles = this.tokenService.getUserRoles();
      if (username) {
        this.currentUserSubject.next({ username, roles });
      }
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap(response => {
          this.tokenService.setToken(response.token);
          const username = this.tokenService.getUsername();
          const roles = this.tokenService.getUserRoles();
          if (username) {
            this.currentUserSubject.next({ username, roles });
          }
        })
      );
  }

  register(userData: RegisterRequest): Observable<any> {
    return this.http.post(`${this.API_URL}/register`, userData);
  }

  logout(): void {
    this.tokenService.removeToken();
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.tokenService.isTokenValid();
  }
    isUser(): boolean {
    return this.tokenService.hasRole('ROLE_USER');
  }

  isAdmin(): boolean {
    return this.tokenService.hasRole('ROLE_ADMIN');
  }

  hasRole(role: string): boolean {
    return this.tokenService.hasRole(role);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
  getUserRoles(): string[] {
    const user = this.getCurrentUser();
    return user ? user.roles : [];
  }
}