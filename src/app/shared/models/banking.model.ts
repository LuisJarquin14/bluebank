export interface BankAccount {
  id: string;
  name: string;
  accountNumber: string;
  type: 'checking' | 'savings';
  balanceCents: number;
  currency: 'USD';
}

export interface Transaction {
  id: string;
  accountId: string;
  description: string;
  amountCents: number;
  type: 'credit' | 'debit';
  category: string;
  createdAt: string;
  status: 'completed' | 'pending' | 'failed';
}
