import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction } from '../models/transaction.model';
import { PagedResponse } from '../models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private readonly API_URL = 'http://localhost:8085/api/v1/accounts';

  constructor(private http: HttpClient) {}

  getTransactionsByAccountId(
    accountId: string, 
    page: number = 0, 
    size: number = 10
  ): Observable<PagedResponse<Transaction>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<PagedResponse<Transaction>>(
      `${this.API_URL}/${accountId}/transactions`, 
      { params }
    );
  }
}