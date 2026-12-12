import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { IonContent, IonIcon } from '@ionic/angular';
import { arrowDownOutline, arrowUpOutline, eyeOffOutline, eyeOutline } from 'ionicons/icons';

import { BankingService } from '../../core/services/banking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonContent, IonIcon, CurrencyPipe, DatePipe],
})
export class DashboardPage {
  private readonly bankingService = inject(BankingService);

  readonly accounts = this.bankingService.accounts;

  readonly transactions = this.bankingService.transactions;

  readonly totalBalanceCents = this.bankingService.totalBalanceCents;

  readonly isBalanceHidden = signal(false);

  readonly eyeIcon = eyeOutline;

  readonly eyeOffIcon = eyeOffOutline;

  readonly incomeIcon = arrowDownOutline;

  readonly expenseIcon = arrowUpOutline;

  toggleBalance(): void {
    this.isBalanceHidden.update((value) => !value);
  }
}
