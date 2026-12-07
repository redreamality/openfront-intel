import { expect, test } from '@playwright/test';

const locales = [
  { prefix: '/', title: 'Your route to the coast is blocked', recommendation: 'Take the safer neutral land first', border: 'the-border-audit' },
  { prefix: '/zh/', title: '通往海岸的路被堵了', recommendation: '先拿风险较低的中立地', border: '边界审计' },
  { prefix: '/fr/', title: 'la route vers la côte est bloquée', recommendation: 'Prenez d’abord le terrain neutre le moins risqué', border: 'laudit-des-frontières' },
  { prefix: '/de/', title: 'Der Weg zur Küste ist versperrt', recommendation: 'Nimm zuerst das sicherere neutrale Land', border: 'die-grenzprüfung' },
  { prefix: '/nl/', title: 'De weg naar de kust is geblokkeerd', recommendation: 'Pak eerst het veiligere neutrale land', border: 'de-grenscontrole' },
];

for (const { prefix, title, recommendation, border } of locales) {
  test(`opening scenario ${prefix} reveals and compares choices on mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${prefix}guides/first-match/#opening-scenario`, { waitUntil: 'domcontentloaded' });

    const scenario = page.locator('#opening-scenario');
    await expect(scenario.getByRole('heading')).toContainText(title);
    await expect(scenario.locator('[data-opening-takeaway]')).toContainText(recommendation);
    await expect(scenario.locator('details')).toHaveCount(3);
    await expect(scenario.locator('details[open]')).toHaveCount(0);

    for (const [choice, href] of [
      ['push', `${prefix}guides/land-combat/`],
      ['ally', `${prefix}mechanics/alliances/`],
      ['redirect', `#${border}`],
    ]) {
      const option = scenario.locator(`[data-opening-choice="${choice}"]`);
      await option.locator('summary').click();
      await expect(option.locator('[data-opening-feedback]')).toBeVisible();
      await expect(option.getByRole('link')).toHaveAttribute('href', href);
      await expect(scenario.locator('details[open]')).toHaveCount(1);
    }

    await scenario.locator('[data-opening-choice="redirect"]').getByRole('link').click();
    await expect(page.locator(':target')).toHaveAttribute('id', border);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

test.describe('opening scenario without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('reveals feedback and switches choices from the keyboard', async ({ page }) => {
    await page.goto('/guides/first-match/#opening-scenario', { waitUntil: 'domcontentloaded' });
    const scenario = page.locator('#opening-scenario');
    const first = scenario.locator('[data-opening-choice="push"]');
    const second = scenario.locator('[data-opening-choice="ally"]');

    await first.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(first.locator('[data-opening-feedback]')).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(first.getByRole('link')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(second.locator('summary')).toBeFocused();
    await page.keyboard.press('Space');
    await expect(second.locator('[data-opening-feedback]')).toBeVisible();
    await expect(first.locator('[data-opening-feedback]')).toBeHidden();
    await expect(scenario.locator('[data-opening-takeaway]')).toBeVisible();
  });
});
