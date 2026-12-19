import { test, expect } from '@playwright/test';
import { servicePages } from '../../src/lib/data/services';

test('explores a leadership story and a technical note with recruiting links', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('header')).toContainText('Onsite / Hybrid / Remote');
  await page.locator('#experience a[href="/leadership"]').click();
  await expect(page.locator('main h1')).toContainText('Leading a team');
  await expect(page.locator('main a[download]')).toHaveAttribute('href', /cv-en.pdf/);
  await page.locator('main a[href="/work/kasbadminton"]').click();
  await expect(page.locator('main')).toContainText('471 matches');
  await page.locator('main a[href="/notes/qris"]').click();
  await expect(page.locator('main')).toContainText('SELECT FOR UPDATE');
  await page.locator('nav .lang-btn').click();
  await expect(page.locator('main a[download]')).toHaveAttribute('href', /cv-id.pdf/);
});

test('gallery switches projects, screen sizes and details', async ({ page }) => {
  await page.goto('/freelance');
  const modal = page.locator('dialog');
  for (const slug of ['kasbadminton', 'putraselamatmakmur', 'statuswahd']) {
    const trigger = page.locator('#showcase [data-project="' + slug + '"] button');
    await trigger.click();
    await expect(modal).toBeVisible();
    await modal.getByRole('button', { name: 'Desktop', exact: true }).click();
    await modal.getByLabel('Berikutnya').click();
    await expect(modal.locator('img')).toHaveAttribute('src', '/v3/projects/' + slug + '-detail.webp');
    await modal.getByRole('button', { name: 'HP', exact: true }).click();
    await expect(modal.locator('img')).toHaveAttribute('src', '/v3/projects/' + slug + '-detail-mobile.webp');
    await modal.locator('img').evaluate((img) => (img as HTMLImageElement).decode());
    await modal.getByLabel('Tutup').click();
    await expect(modal).not.toBeVisible();
  }
});
test('all service pages are linked, bilingual and lead back to the freelance site', async ({ page, request }) => {
  await page.goto('/freelance');
  await expect(page.locator('#handover')).toContainText('Hak dan akses');
  for (const service of servicePages) {
    const path = '/freelance/' + service.slug;
    await expect(page.locator('#services a[href="' + path + '"]').first()).toBeVisible();
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(service.id[0]);
    expect(html).toContain('<html lang="id">');
    expect(html).not.toMatch(/priceRange|priceCurrency|Rp\s*\d/);
  }
  await page.locator('#services h3 a').first().click();
  await expect(page).toHaveURL(/\/freelance\/company-profile$/);
  await expect(page.locator('main a[data-service]')).toHaveAttribute('href', /wa.me/);
  await page.locator('nav .lang-btn').click();
  await expect(page.locator('main h1')).toHaveText(servicePages[0].en[0]);
  await page.locator('main a[href="/freelance#services"]').click();
  await expect(page.locator('#services')).toBeVisible();
});
test('keeps the first page view and excludes query data', async ({ page }) => {
  await page.goto('/freelance?private=secret');
  await page.waitForSelector('html.hydrated');
  const queue = await page.evaluate(() => (window as Window & { dataLayer?: unknown[] }).dataLayer);
  expect(queue).toEqual([{ event: 'page_view', source: '/freelance', section: 'main', destination: 'direct' }]);
});
