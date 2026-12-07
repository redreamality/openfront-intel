import { expect, test } from '@playwright/test';

for (const prefix of ['', '/zh', '/fr', '/de', '/nl']) {
  test(`contextual links reach the matching locale and interactive anchor [${prefix || '/en'}]`, async ({ page }) => {
    await page.goto(`${prefix}/guides/first-match/`);
    const map = page.locator('[data-context-link="svalmel-opening"]');
    const costs = page.locator('[data-context-link="building-costs"]');
    await expect(map).toHaveAttribute('href', `${prefix}/maps/svalmel/#opening-comparison`);
    await expect(costs).toHaveAttribute('href', `${prefix}/mechanics/structures/#build-cost-compare`);

    await map.click();
    await expect(page.locator('#opening-comparison')).toBeVisible();
    await page.goBack();
    await costs.click();
    await expect(page.locator('#build-cost-compare')).toBeVisible();

    await page.goto(`${prefix}/changelog/v37/`);
    const trade = page.locator('[data-context-link="alliance-trade"]');
    await expect(trade).toHaveAttribute('href', `${prefix}/mechanics/trade/`);
    await trade.click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/mechanics/trade/$`));
  });
}

for (const consent of ['essential', 'analytics']) {
  test(`contextual link telemetry respects ${consent} consent`, async ({ page }) => {
    await page.route('https://www.googletagmanager.com/**', (route) => route.abort());
    await page.addInitScript((value) => {
      localStorage.setItem('openfront-intel-consent-v1', value);
      Object.assign(window, { gtag: (...args: unknown[]) => {
        if (args[0] === 'event') sessionStorage.setItem('test-engagement-event', JSON.stringify(args));
      } });
    }, consent);
    await page.goto('/changelog/v37/');
    await page.locator('[data-context-link="alliance-trade"]').click();
    await expect(page).toHaveURL(/\/mechanics\/trade\/$/);
    const event = await page.evaluate(() => sessionStorage.getItem('test-engagement-event'));
    expect(event).toBe(consent === 'analytics'
      ? JSON.stringify(['event', 'context_link_open', { link_id: 'alliance-trade' }])
      : null);
  });
}
