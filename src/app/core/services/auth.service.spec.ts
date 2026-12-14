import { TestBed } from '@angular/core/testing';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { describe, expect, it, vi } from 'vitest';

import { AuthService } from './auth.service';
import { SupabaseService } from './supabase.service';

function setup(isConfigured = true) {
  let emit: (event: AuthChangeEvent, session: Session | null) => void = () => {
    throw new Error('Auth listener is not initialized.');
  };

  const unsubscribe = vi.fn();

  const signInWithPassword = vi.fn().mockResolvedValue({
    error: null,
  });

  const signOut = vi.fn().mockResolvedValue({
    error: null,
  });

  const onAuthStateChange = vi.fn((callback: (event: AuthChangeEvent, session: Session | null) => void) => {
    emit = callback;

    return {
      data: {
        subscription: {
          unsubscribe,
        },
      },
    };
  });

  TestBed.configureTestingModule({
    providers: [
      {
        provide: SupabaseService,
        useValue: {
          isConfigured,
          client: {
            auth: {
              onAuthStateChange,
              signInWithPassword,
              signOut,
            },
          },
        },
      },
    ],
  });

  return {
    service: TestBed.inject(AuthService),
    emit: (event: AuthChangeEvent, session: Session | null) => emit(event, session),
    onAuthStateChange,
    signInWithPassword,
    signOut,
    unsubscribe,
  };
}

describe('AuthService', () => {
  it('should start in the initializing state', () => {
    const { service } = setup();

    expect(service.isInitializing()).toBe(true);
    expect(service.isAuthenticated()).toBe(false);
    expect(service.session()).toBeNull();
  });

  it('should handle a missing backend configuration', () => {
    const { service, onAuthStateChange } = setup(false);

    expect(service.status()).toBe('unconfigured');
    expect(service.isAuthenticated()).toBe(false);
    expect(onAuthStateChange).not.toHaveBeenCalled();
  });

  it('should handle an anonymous initial session', () => {
    const { service, emit } = setup();

    emit('INITIAL_SESSION', null);

    expect(service.status()).toBe('anonymous');
    expect(service.user()).toBeNull();
    expect(service.isInitializing()).toBe(false);
  });

  it('should sign in with email and password', async () => {
    const { service, signInWithPassword } = setup();

    await service.signIn('demo@example.com', 'test-password');

    expect(signInWithPassword).toHaveBeenCalledWith({
      email: 'demo@example.com',
      password: 'test-password',
    });
  });

  it('should propagate sign-in errors', async () => {
    const { service, signInWithPassword } = setup();

    signInWithPassword.mockResolvedValueOnce({
      error: new Error('Invalid credentials'),
    });

    await expect(service.signIn('demo@example.com', 'wrong-password')).rejects.toThrow('Invalid credentials');
  });

  it('should sign out the current session', async () => {
    const { service, signOut } = setup();

    await service.signOut();

    expect(signOut).toHaveBeenCalledWith({
      scope: 'local',
    });
  });

  it('should unsubscribe when destroyed', () => {
    const { unsubscribe } = setup();

    TestBed.resetTestingModule();

    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });
});
