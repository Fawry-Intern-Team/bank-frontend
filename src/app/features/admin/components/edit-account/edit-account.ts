import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AccountService } from '../../../../core/services/account.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-edit-account',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './edit-account.html',
  styleUrl: './edit-account.css'
})
export class EditAccount implements OnInit {
  accountForm!: FormGroup;
  accountId!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private accountService: AccountService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.accountId = this.route.snapshot.paramMap.get('id')!;
    this.accountForm = this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      cardName: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
    });

    this.loadAccount();
  }

  loadAccount(): void {
    this.accountService.getAccountById(this.accountId).subscribe((data) => {
      this.accountForm.patchValue({
        cardName: data.cardName,
        cardNumber: data.cardNumber,
        email: data.email
      });
    });
  }

  onSubmit(): void {
    if (this.accountForm.valid) {
      const updatedAccount = {
        id: this.accountId,
        ...this.accountForm.value
      };
      this.accountService.updateAccount(updatedAccount).subscribe(() => {
        this.router.navigate(['/admin/accounts']);
      }, error => {
        console.error('Error updating account:', error);
      });
    }
  }
}
