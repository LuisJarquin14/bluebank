import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonIcon, IonRouterOutlet } from '@ionic/angular';
import { businessOutline } from 'ionicons/icons';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  templateUrl: './auth-layout.component.html',
  styleUrls: ['./auth-layout.component.scss'],
  // Keep eager change detection for nested Ionic routed pages.
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [IonIcon, IonRouterOutlet],
})
export class AuthLayoutComponent {
  readonly brandIcon = businessOutline;
}
