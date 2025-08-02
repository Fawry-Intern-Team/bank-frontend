import { Injectable } from '@angular/core';
import { JwtPayload } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class TokenService {
  private readonly TOKEN_KEY = 'auth_token';

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  decodeToken(): JwtPayload | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload;
    } catch (error) {
      return null;
    }
  }

  isTokenValid(): boolean {
    const payload = this.decodeToken();
    if (!payload) return false;

    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp > currentTime;
  }

  getUserRoles(): string[] {
    const payload = this.decodeToken();
    return payload?.roles || [];
  }

  getUsername(): string | null {
    const payload = this.decodeToken();
    return payload?.sub || null;
  }
  getAccountId(): string | null {
    const payload = this.decodeToken();
    return payload?.accountId || null;
  }
  hasRole(role: string): boolean {
    return this.getUserRoles().includes(role);
  }
}