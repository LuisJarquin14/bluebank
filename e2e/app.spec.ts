import { expect, test } from '@playwright/test';

test('redirects unauthenticated users to the login page', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/\/auth\/login$/);

  await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
});

test('protects the banking dashboard', async ({ page }) => {
  await page.goto('/dashboard');

  await expect(page).toHaveURL(/\/auth\/login$/);

  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toHaveCount(0);
});

test('renders the login form without backend credentials', async ({ page }) => {
  await page.goto('/auth/login');

  await expect(page.getByLabel('Email address')).toBeVisible();

  await expect(page.getByLabel('Password', { exact: true })).toBeVisible();

  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeDisabled();

  await expect(page.getByText('Backend not configured.', { exact: false })).toBeVisible();
});
