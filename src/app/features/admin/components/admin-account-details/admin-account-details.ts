
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

import { TransactionService } from '../../../../core/services/transaction.service';
import { Transaction } from '../../../../core/models/transaction.model';
import { AccountService } from '../../../../core/services/account.service';
import { Account } from '../../../../core/models/account.model';
import { PagedResponse } from '../../../../core/models/pagination.model';
import { HighlightTransaction } from '../../../../highlight-transaction';

@Component({
  selector: 'app-admin-account-details',
 standalone: true,
  imports: [CommonModule, CardModule, TableModule, ButtonModule,HighlightTransaction],
  templateUrl: './admin-account-details.html',
  styleUrl: './admin-account-details.css'
})
export class AdminAccountDetails implements OnInit {
  accountId!: string;
  account!: Account;
  transactions: Transaction[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  totalRecords = 0;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private accountService: AccountService,
    private transactionService: TransactionService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.accountId = idParam;
      this.loadAccount();
    }
  }

  loadAccount(): void {
    this.accountService.getAccountById(this.accountId).subscribe(account => {
      this.account = account;
      this.loadTransactions();
    });
  }

  loadTransactions(event?: any): void {
    if (!this.account) {
      return;
    }
    this.loading = true;
    const pageIndex = event ? Math.floor(event.first / event.rows) : this.page;
    const pageSize = event ? event.rows : this.size;
    this.transactionService
      .getTransactionsByAccountId(this.account.id, pageIndex, pageSize)
      .subscribe((res: PagedResponse<Transaction>) => {
        this.transactions = res.content;
        this.totalPages = res.totalPages;
        this.totalRecords = res.totalElements || res.content.length;
        this.loading = false;
      });
  }

  onLazyLoad(event: any): void {
    this.loadTransactions(event);
  }
}