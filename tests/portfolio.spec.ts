import { expect, test } from '@playwright/test';

test.describe('Portfolio UI and navigation flows', () => {
  test('renders real identity with no dead optional links', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Vien Calderon');
    await expect(page.locator('.brand')).toContainText('vnsannn');
    await expect(page.locator('.status-pill')).toContainText('Still learning');
    await expect(page.getByRole('link', { name: /LinkedIn/i })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Resume/i })).toHaveCount(0);

    const portrait = page.locator('img[src="/images/vien-portrait.jpg"]');
    await expect(portrait).toBeVisible();
    const naturalWidth = await portrait.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    await expect(page.locator('section.surface-hero')).toHaveCount(1);
    await expect(page.locator('section.surface-projects')).toHaveCount(1);
    await expect(page.locator('section.surface-journey')).toHaveCount(1);
    await expect(page.locator('section.surface-notes')).toHaveCount(1);
    await expect(page.locator('section.surface-contact')).toHaveCount(1);
  });

  test('toggles dark and light theme and persists across reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('filters project cards by category', async ({ page }) => {
    await page.goto('/');
    const visibleCards = page.locator('.project-card:visible');
    await expect(visibleCards).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Web' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Systems' }).click();
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('OS Concurrency & Scheduling Lab');
    await page.getByRole('button', { name: 'Java OOP' }).click();
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('OOP Mini Systems');
    await page.getByRole('button', { name: 'All' }).click();
    await expect(visibleCards).toHaveCount(2);
  });

  test('opens project case study and MDX blog note pages', async ({ page }) => {
    await page.goto('/projects/oop-mini-systems');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('OOP Mini Systems');
    await expect(page.getByRole('link', { name: /View on GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/vnsannn/mini-system',
    );

    await page.goto('/blog/html-forms-without-hacks');
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'HTML Forms Without Browser Hacks',
    );
    await expect(page.locator('.prose-content pre').first()).toBeVisible();
  });

  test('validates contact form inline and submits cleanly to /api/contact', async ({ page }) => {
    await page.goto('/#contact');
    await page.getByRole('button', { name: 'Send Message' }).click();
    await expect(page.locator('#error-summary')).toBeVisible();
    await expect(page.locator('#name-error')).not.toBeEmpty();

    await page.fill('#contact-name', 'Vien Reviewer');
    await page.fill('#contact-email', 'reviewer@example.com');
    await page.fill('#contact-message', 'Testing the full contact submission flow end to end.');
    await page.getByRole('button', { name: 'Send Message' }).click();

    await expect(page.locator('#form-success')).toBeVisible();
    await expect(page.locator('#form-success-detail')).toContainText('Vien Reviewer');
  });
});
