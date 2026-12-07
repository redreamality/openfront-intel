import { expect, test } from '@playwright/test';

const cases = [
  { prefix: '', title: 'Compare Svalmel openings', firstMove: 'First move' },
  { prefix: '/zh', title: '对比 Svalmel 开局', firstMove: '第一步' },
  { prefix: '/de', title: 'Svalmel-Starts vergleichen', firstMove: 'Erster Zug' },
  { prefix: '/fr', title: 'Comparer les ouvertures sur Svalmel', firstMove: 'Premier mouvement' },
  { prefix: '/nl', title: 'Vergelijk openingen op Svalmel', firstMove: 'Eerste zet' },
];

for (const { prefix, title, firstMove } of cases) {
  test(`Svalmel map can compare two localized openings (${prefix || '/en'})`, async ({ page }) => {
    await page.goto(`${prefix}/maps/svalmel/#opening-comparison`, { waitUntil: 'domcontentloaded' });
    const comparison = page.getByRole('region', { name: title });
    const west = comparison.locator('[data-opening="west"]');
    const north = comparison.locator('[data-opening="north"]');
    const center = comparison.locator('[data-opening="center"]');
    const northPin = comparison.locator('.map-pin[data-region="north"]');
    const centerButton = comparison.locator('.region-picker [data-region="center"]');

    await expect(comparison.locator('img')).toBeVisible();
    await expect.poll(() => comparison.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    await expect(west.getByText(firstMove, { exact: true })).toBeVisible();
    await expect(north).toBeHidden();
    await northPin.click();
    await expect(northPin).toHaveAttribute('aria-pressed', 'true');
    await expect(comparison.locator('.region-picker [data-region="north"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(west).toBeVisible();
    await expect(north.getByText(firstMove, { exact: true })).toBeVisible();

    await centerButton.focus();
    await centerButton.press('Enter');
    await expect(centerButton).toHaveAttribute('aria-pressed', 'true');
    await expect(west).toBeHidden();
    await expect(north).toBeVisible();
    await expect(center).toBeVisible();
    await centerButton.press('Space');
    await expect(center).toBeHidden();
    await expect(north).toBeVisible();
  });
}

test('Svalmel comparison stacks options within the mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto('/fr/maps/svalmel/#opening-comparison', { waitUntil: 'domcontentloaded' });
  const comparison = page.locator('#opening-comparison');
  await comparison.locator('.region-picker [data-region="north"]').click();
  await expect(comparison.locator('[data-opening]:visible')).toHaveCount(2);
  const { westBottom, northTop, northLeft, northRight } = await comparison.evaluate((element) => {
    const west = element.querySelector('[data-opening="west"]')!.getBoundingClientRect();
    const north = element.querySelector('[data-opening="north"]')!.getBoundingClientRect();
    return { westBottom: west.bottom, northTop: north.top, northLeft: north.left, northRight: north.right };
  });
  expect(northTop).toBeGreaterThanOrEqual(westBottom);
  expect(northLeft).toBeGreaterThanOrEqual(0);
  expect(northRight).toBeLessThanOrEqual(320);
});

test.describe('Svalmel without scripting', () => {
  test.use({ javaScriptEnabled: false });

  test('shows all opening notes without dead controls', async ({ page }) => {
    await page.goto('/maps/svalmel/#opening-comparison', { waitUntil: 'domcontentloaded' });
    const comparison = page.getByRole('region', { name: 'Compare Svalmel openings' });
    await expect(comparison.getByRole('button')).toHaveCount(0);
    await expect(comparison.locator('[data-opening]:visible')).toHaveCount(3);
  });
});
