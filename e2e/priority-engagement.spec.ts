import { expect, test } from '@playwright/test';
import { engagementTargets, priorityEngagement } from '../src/config/priority-engagement';

for (const prefix of ['', '/zh', '/fr', '/de', '/nl']) {
  for (const [path, targets] of Object.entries(priorityEngagement)) {
    test(`priority decisions ${prefix}${path}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 840 });
      await page.goto(`${prefix}${path}`, { waitUntil: 'domcontentloaded' });
      const panel = page.locator('[data-priority-engagement]');
      await expect(panel).toHaveCount(1);
      await expect(panel.getByRole('link')).toHaveCount(targets.length);
      for (const target of targets) {
        const link = panel.locator(`[data-priority-action="${target}"]`);
        await expect(link).toHaveAttribute('href', `${prefix}${engagementTargets[target]}`);
        await expect(link).toHaveAccessibleName(/\S/);
      }
      expect(await panel.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= window.innerWidth;
      })).toBe(true);
    });
  }
}

test('priority decisions lead to the localized map comparison', async ({ page }) => {
  await page.goto('/zh/maps/', { waitUntil: 'domcontentloaded' });
  await page.locator('[data-priority-action="map"]').press('Enter');
  await expect(page).toHaveURL(/\/zh\/maps\/svalmel\/#opening-comparison$/);
  await expect(page.locator('#opening-comparison')).toBeVisible();
});
