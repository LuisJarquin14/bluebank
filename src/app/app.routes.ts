import type { Route, Routes } from '@angular/router';

import { authGuard, guestGuard } from './core/guards/auth.guard';

function previewRoute(path: string, heading: string, description: string, showMenu = false): Route {
  return {
    path,
    title: `${heading} | BlueBank`,
    loadComponent: () =>
      import('./shared/components/module-preview/module-preview.page').then((module) => module.ModulePreviewPage),
    data: {
      heading,
      description,
      showMenu,
    },
  };
}

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () =>
      import('./layouts/auth-layout/auth-layout.component').then((module) => module.AuthLayoutComponent),

    children: [
      {
        path: 'login',
        title: 'Sign in | BlueBank',
        canActivate: [guestGuard],
        loadComponent: () => import('./features/auth/login/login.page').then((module) => module.LoginPage),
      },
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadComponent: () =>
      import('./layouts/banking-layout/banking-layout.component').then((module) => module.BankingLayoutComponent),

    children: [
      {
        path: 'dashboard',
        title: 'Overview | BlueBank',
        loadComponent: () => import('./features/dashboard/dashboard.page').then((module) => module.DashboardPage),
      },

      previewRoute('accounts', 'My accounts', 'View and manage your bank accounts.'),

      previewRoute('transfers', 'Transfers', 'Send money between simulated bank accounts.'),

      previewRoute('transactions', 'Transactions', 'Explore your financial activity.'),

      previewRoute('more/cards', 'Digital cards', 'Manage your simulated banking cards.'),

      previewRoute('more/payments', 'Payments', 'Manage and simulate your bill payments.'),

      previewRoute('more/profile', 'My profile', 'Manage your profile and preferences.'),

      previewRoute('more', 'More', 'Explore additional banking services.', true),

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
