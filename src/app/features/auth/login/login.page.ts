import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonIcon, NavController } from '@ionic/angular';
import { eyeOffOutline, eyeOutline } from 'ionicons/icons';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, IonContent, IonIcon],
})
export class LoginPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly navigation = inject(NavController);

  readonly auth = inject(AuthService);

  readonly eyeIcon = eyeOutline;
  readonly eyeOffIcon = eyeOffOutline;

  readonly isSubmitting = signal(false);
  readonly isPasswordVisible = signal(false);
  readonly errorMessage = signal('');

  readonly form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  togglePasswordVisibility(): void {
    this.isPasswordVisible.update((visible) => !visible);
  }

  async submit(): Promise<void> {
    if (this.isSubmitting() || this.auth.status() !== 'anonymous') {
      return;
    }

    this.errorMessage.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();

    this.isSubmitting.set(true);

    try {
      await this.auth.signIn(email, password);

      this.form.controls.password.reset();

      await this.navigation.navigateRoot('/dashboard', {
        replaceUrl: true,
      });
    } catch {
      this.errorMessage.set('Unable to sign in. Check your credentials and try again.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
