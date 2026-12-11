import { Injectable, computed, signal } from '@angular/core'

import {
  BankAccount,
  Transaction
} from '../../shared/models/banking.model';

@Injectable({
  providedIn: 'root'
})
export class BankingService {


  private readonly accountsState = signal<BankAccount[]>([
    {
      id: 'acc-001',
      name: 'Savings account',
      accountNumber: '3024',
      type: 'savings',
      balanceCents: 625000,
      currency: 'USD'
    },
    {
      id: 'acc-002',
      name: 'Checking account',
      accountNumber: '8091',
      type: 'checking',
      balanceCents: 220000,
      currency: 'USD'
    }
  ]);

  private readonly transactionsState = signal<Transaction[]>([
    {
      id: 'txn-001',
      accountId: 'acc-001',
      description: 'Salary deposit',
      amountCents: 45000,
      type: 'credit',
      category: 'Income',
      createdAt: '2026-12-11T09:00:00-05:00',
      status: 'completed'
    },
    {
      id: 'txn-002',
      accountId: 'acc-002',
      description: 'Supermarket',
      amountCents: 3250,
      type: 'debit',
      category: 'Shopping',
      createdAt: '2026-12-10T14:00:00-05:00',
      status: 'completed'
    },
    {
      id: 'txn-003',
      accountId: 'acc-002',
      description: 'Utility payment',
      amountCents: 8500,
      type: 'debit',
      category: 'Services',
      createdAt: '2026-12-09T10:00:00-05:00',
      status: 'completed'
    }
  ]);

  readonly accounts = this.accountsState.asReadonly();

  readonly transactions = this.transactionsState.asReadonly();

  readonly totalBalanceCents = computed(() =>
    this.accounts().reduce(
      (total, account) => total + account.balanceCents,
      0
    )
  );
}
