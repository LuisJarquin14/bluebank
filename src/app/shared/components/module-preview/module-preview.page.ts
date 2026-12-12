import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular';
import { constructOutline } from 'ionicons/icons';

import { BANKING_NAVIGATION } from '../../config/navigation.config';

@Component({
  selector: 'app-module-preview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonContent, IonIcon, RouterLink],
  template: `
    <ion-content>
      <main class="bb-page">
        <h1 class="bb-page-title">
          {{ heading() }}
        </h1>

        <p class="bb-page-description">
          {{ description() }}
        </p>

        @if (showMenu()) {
          <div class="module-links">
            @for (item of additionalNavigation; track item.path) {
              <a class="bb-surface module-link" [routerLink]="item.path">
                <ion-icon [icon]="item.icon" aria-hidden="true"></ion-icon>

                <span>{{ item.label }}</span>
              </a>
            }
          </div>
        } @else {
          <section class="bb-surface preview">
            <ion-icon [icon]="previewIcon" aria-hidden="true"></ion-icon>

            <h2>Coming soon</h2>

            <p>This feature is currently under development.</p>

            <a routerLink="/dashboard"> Back to dashboard </a>
          </section>
        }
      </main>
    </ion-content>
  `,
  styles: [
    `
      .preview {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        margin-top: 24px;
        padding: 40px 24px;
        text-align: center;
      }

      .preview ion-icon {
        font-size: 42px;
        color: var(--bb-primary);
      }

      .preview h2,
      .preview p {
        margin: 0;
      }

      .preview p {
        color: var(--bb-text-secondary);
      }

      .preview a {
        margin-top: 12px;
        color: var(--bb-primary-dark);
        font-weight: 600;
      }

      .module-links {
        display: grid;
        gap: 12px;
        margin-top: 24px;
      }

      .module-link {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 20px;
        font-weight: 600;
      }

      .module-link ion-icon {
        font-size: 24px;
        color: var(--bb-primary);
      }
    `,
  ],
})
export class ModulePreviewPage {
  readonly heading = input('Coming soon');

  readonly description = input('');

  readonly showMenu = input(false);

  readonly previewIcon = constructOutline;

  readonly additionalNavigation = BANKING_NAVIGATION.filter((item) => item.desktopOnly);
}
