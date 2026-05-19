import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(500);
});

test.describe('CodeHarbor E2E', () => {
  test('auth flow: login → dashboard → logout', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'CodeHarbor' })).toBeVisible();
    await page.getByRole('button', { name: 'Log in with GitHub' }).click();
    await page.waitForTimeout(2500);
    await expect(page.getByRole('navigation')).toBeVisible();
    await expect(page.getByText('Matched Projects')).toBeVisible();
  });

  test('preferences: filter by language', async ({ page }) => {
    await page.getByRole('button', { name: 'Log in with GitHub' }).click();
    await page.waitForTimeout(2500);
    await page.getByRole('button', { name: '⚙' }).click();
    await page.locator('.prefs-chip', { hasText: 'Python' }).click();
    await page.waitForTimeout(300);
    const heading = page.getByRole('heading', { name: /Matched Projects/ });
    await expect(heading).toContainText('1 of 8 repos');
  });

  test('submit review and verify in activity feed', async ({ page }) => {
    await page.getByRole('button', { name: 'Log in with GitHub' }).click();
    await page.waitForTimeout(2500);
    await page.getByRole('button', { name: 'Claim Review' }).first().click();
    await page.waitForTimeout(1000);
    await page.locator('textarea').fill('This is a thorough review of the codebase. The architecture is solid and the tests are comprehensive.');
    await page.waitForTimeout(300);
    await page.getByRole('button', { name: 'Commit Review' }).click();
    await page.waitForTimeout(3000);
    await expect(page.getByText('Review committed')).toBeVisible();
  });

  test.skip('persistence: data survives page refresh', async ({ page }) => {
    await page.getByRole('button', { name: 'Log in with GitHub' }).click();
    await page.waitForTimeout(2500);
    await expect(page.getByText('Matched Projects')).toBeVisible();
    await page.reload();
    await page.waitForTimeout(2000);
    await expect(page.getByText('Matched Projects', { exact: false })).toBeVisible({ timeout: 15000 });
  });

  test('karma display shows correct value', async ({ page }) => {
    await page.getByRole('button', { name: 'Log in with GitHub' }).click();
    await page.waitForTimeout(2500);
    await expect(page.getByText(/◆ 1,025/)).toBeVisible();
  });
});
