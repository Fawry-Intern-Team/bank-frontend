export interface User {
  username: string;
  roles: string[];
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  cardNumber: string;
  cardName: string;
}

export interface JwtPayload {
  sub: string;
  roles: string[];
  exp: number;
  accountId: string;
}