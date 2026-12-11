import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal
} from '@angular/core';

import {
  CurrencyPipe,
  DatePipe
} from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular';

import {
  BankingService
} from '../../core/services/banking.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    CurrencyPipe,
    DatePipe
  ]
})
export class DashboardPage {

  private readonly bankingService = inject(BankingService);

  readonly accounts = this.bankingService.accounts;

  readonly transactions = this.bankingService.transactions;

  readonly totalBalanceCents =
    this.bankingService.totalBalanceCents;

  readonly isBalanceHidden = signal(false);

  toggleBalance(): void {
    this.isBalanceHidden.update(value => !value);
  }

}
