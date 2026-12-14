import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import type { CanActivateFn } from '@angular/router';
import { catchError, filter, map, of, take, timeout } from 'rxjs';

import { AuthService } from '../services/auth.service';

function resolvedAuthStatus() {
  const auth = inject(AuthService);

  return toObservable(auth.status).pipe(
    filter((status) => status !== 'initializing'),
    take(1),
    timeout({ first: 10000 }),
    catchError(() => of('error' as const)),
  );
}

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  return resolvedAuthStatus().pipe(
    map((status) => (status === 'authenticated' ? true : router.createUrlTree(['/auth/login']))),
  );
};

export const guestGuard: CanActivateFn = () => {
  const router = inject(Router);

  return resolvedAuthStatus().pipe(
    map((status) => (status === 'authenticated' ? router.createUrlTree(['/dashboard']) : true)),
  );
};
