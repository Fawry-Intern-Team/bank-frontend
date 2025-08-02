import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '../../../../core/services/account.service';
import { Account } from '../../../../core/models/account.model';
import { PagedResponse } from '../../../../core/models/pagination.model';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, TableModule, FormsModule,CardModule],
  templateUrl: './account-list.html',
  styleUrl: './account-list.css'
})
export class AccountList implements OnInit {
  accounts: Account[] = [];
  page = 0;
  size = 10;
  totalPages = 0;
  loading = false;

  filters = {
    cardName: '',
    cardNumber: ''
  };


  constructor(private accountService: AccountService) { }

  ngOnInit(): void {
    this.loadAccounts();
  }

loadAccounts(): void {
  const body = {
    page: this.page,
    size: this.size,
    cardName: this.filters.cardName,
    cardNumber: this.filters.cardNumber
  };

  this.accountService.getAccounts(body).subscribe((res: PagedResponse<Account>) => {
    this.accounts = res.content;
    this.totalPages = res.totalPages;
    this.loading = false;
  });
}


  onLazyLoad(event: any): void {
    this.page = Math.floor(event.first / event.rows);
    this.size = event.rows;
    this.loadAccounts();
  }
  deleteAccount(accountId: string): void {
    this.accountService.deleteAccount(accountId).subscribe(() => {
      this.accounts = this.accounts.filter(acc => acc.id !== accountId);
      this.loadAccounts();
    }, error => {
      console.error('Error deleting account:', error);
    });
  }
  applyFilters(): void {
    this.page = 0;
    this.loadAccounts();
  }

  resetFilters(): void {
    this.filters = { cardName: '', cardNumber: '' };
    this.page = 0;
    this.loadAccounts();
  }

}