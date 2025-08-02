export interface Transaction {
  transactionId: string;
  createdAt: string;
  updatedAt: string;
  amount: number;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER';
  description: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
}