import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon, IonRouterOutlet, NavController } from '@ionic/angular';
import { businessOutline, logOutOutline } from 'ionicons/icons';

import { AuthService } from '../../core/services/auth.service';
import { BANKING_NAVIGATION } from '../../shared/config/navigation.config';

@Component({
  selector: 'app-banking-layout',
  standalone: true,
  templateUrl: './banking-layout.component.html',
  styleUrls: ['./banking-layout.component.scss'],
  // Keep eager change detection for nested Ionic routed pages.
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink, RouterLinkActive, IonIcon, IonRouterOutlet],
})
export class BankingLayoutComponent {
  private readonly auth = inject(AuthService);
  private readonly navigationController = inject(NavController);

  readonly navigation = BANKING_NAVIGATION;

  readonly brandIcon = businessOutline;
  readonly logoutIcon = logOutOutline;

  readonly isSigningOut = signal(false);
  readonly logoutError = signal('');

  async logout(): Promise<void> {
    if (this.isSigningOut()) {
      return;
    }

    this.isSigningOut.set(true);
    this.logoutError.set('');

    try {
      await this.auth.signOut();

      await this.navigationController.navigateRoot('/auth/login', { replaceUrl: true });
    } catch {
      this.logoutError.set('Unable to sign out. Please try again.');
    } finally {
      this.isSigningOut.set(false);
    }
  }
}
