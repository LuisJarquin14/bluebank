import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import type { Session } from '@supabase/supabase-js';

import { SupabaseService } from './supabase.service';

export type AuthStatus = 'initializing' | 'unconfigured' | 'anonymous' | 'authenticated' | 'error';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly supabase = inject(SupabaseService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly sessionState = signal<Session | null>(null);
  private readonly statusState = signal<AuthStatus>('initializing');

  readonly session = this.sessionState.asReadonly();
  readonly status = this.statusState.asReadonly();

  readonly user = computed(() => this.session()?.user ?? null);

  readonly isAuthenticated = computed(() => this.status() === 'authenticated');

  readonly isInitializing = computed(() => this.status() === 'initializing');

  constructor() {
    this.initialize();
  }

  private initialize(): void {
    if (!this.supabase.isConfigured) {
      this.statusState.set('unconfigured');
      return;
    }

    try {
      const { data } = this.supabase.client.auth.onAuthStateChange((_event, session) => {
        this.sessionState.set(session);

        this.statusState.set(session ? 'authenticated' : 'anonymous');
      });

      this.destroyRef.onDestroy(() => {
        data.subscription.unsubscribe();
      });
    } catch {
      this.sessionState.set(null);
      this.statusState.set('error');
    }
  }

  async signIn(email: string, password: string): Promise<void> {
    const { error } = await this.supabase.client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      throw error;
    }
  }

  async signOut(): Promise<void> {
    const { error } = await this.supabase.client.auth.signOut({
      scope: 'local',
    });

    if (error) {
      throw error;
    }
  }
}
