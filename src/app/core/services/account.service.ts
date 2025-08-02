import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Account, CreateAccountRequest, UpdateAccountRequest } from '../models/account.model';
import { PagedResponse } from '../models/pagination.model';
import { AccountFilterRequest } from '../models/account.model';
@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private readonly API_URL = 'http://localhost:8085/api/v1/accounts';

  constructor(private http: HttpClient) { }

  getAccounts(filterRequest: AccountFilterRequest): Observable<PagedResponse<Account>> {

    return this.http.post<PagedResponse<Account>>(this.API_URL+'/filter', filterRequest);
  }
  getAccountById(id: string): Observable<Account> {
    return this.http.get<Account>(`${this.API_URL}/${id}`);
  }
  

  createAccount(account: CreateAccountRequest): Observable<Account> {
    return this.http.post<Account>(this.API_URL, account);
  }

  updateAccount(account: UpdateAccountRequest): Observable<Account> {
    return this.http.patch<Account>(`${this.API_URL}/${account.id}`, account);
  }

  deleteAccount(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
