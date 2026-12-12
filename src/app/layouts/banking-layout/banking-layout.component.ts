import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon, IonRouterOutlet } from '@ionic/angular';
import { businessOutline } from 'ionicons/icons';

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
  readonly navigation = BANKING_NAVIGATION;

  readonly brandIcon = businessOutline;
}
