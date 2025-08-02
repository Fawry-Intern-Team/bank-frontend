
export interface Account {
  id: string;
  cardNumber: string;
  balance: number;
  cardName: string;
  accountType: string;
  email: string;
}

export interface CreateAccountRequest {
  accountHolder: string;
  initialBalance: number;
  currency: string;
  accountType: string;
}

export interface UpdateAccountRequest {
  id: string;
  cardName?: string;
  cardNumber?: string;
  email?: string;
 
}
export interface AccountFilterRequest {
  page: number;
  size: number;
  cardName?: string;
  cardNumber?: string;
}
