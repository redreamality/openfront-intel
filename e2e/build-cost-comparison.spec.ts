import { expect, test } from '@playwright/test';

const localized = [
  { prefix: '', heading: 'Building cost comparison', compare: 'Compare builds', port: 'Port', factory: 'Factory' },
  { prefix: '/zh', heading: '建筑成本对比', compare: '对比建造方案', port: '港口', factory: '工厂' },
  { prefix: '/fr', heading: 'Comparatif des coûts de construction', compare: 'Comparer les constructions', port: 'Port', factory: 'Usine' },
  { prefix: '/de', heading: 'Baukostenvergleich', compare: 'Bauvorhaben vergleichen', port: 'Hafen', factory: 'Fabrik' },
  { prefix: '/nl', heading: 'Bouwkosten vergelijken', compare: 'Vergelijk bouwplannen', port: 'Haven', factory: 'Fabriek' },
];

for (const { prefix, heading, compare, port, factory } of localized) {
  test(`building comparison is usable on mobile [${prefix.slice(1) || 'en'}]`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(`${prefix}/mechanics/structures/#build-cost-compare`, { waitUntil: 'domcontentloaded' });
    const tool = page.getByRole('region', { name: heading });
    const plans = tool.locator('[data-comparison-results]');
    await tool.getByRole('button', { name: compare }).click();
    await expect(plans.getByRole('heading', { name: new RegExp(`${port}$`) })).toBeVisible();
    await expect(plans.getByRole('heading', { name: new RegExp(`${factory}$`) })).toBeVisible();
    await expect(plans.locator('[data-build-cost]')).toHaveText([/125\D000/, /125\D000/]);
    const sizing = await tool.evaluate((element) => ({
      container: element.clientWidth,
      content: element.scrollWidth,
    }));
    expect(sizing.content).toBeLessThanOrEqual(sizing.container);
  });
}

test('uses shared trade count, reports shortfall and estimates payback from explicit income', async ({ page }) => {
  await page.goto('/mechanics/structures/#build-cost-compare', { waitUntil: 'domcontentloaded' });
  const tool = page.getByRole('region', { name: 'Building cost comparison' });
  const planB = tool.getByRole('group', { name: 'Plan B' });
  const selectorB = planB.getByRole('combobox');
  const resultsA = tool.locator('[data-result="a"]');
  const resultsB = tool.locator('[data-result="b"]');
  await tool.getByLabel('Available gold').fill('300000');
  await tool.getByText('Buildings counted toward price', { exact: true }).click();
  await tool.getByLabel('Ports and factories combined').fill('2');
  await tool.getByLabel('Defense Post', { exact: true }).fill('1');
  await tool.getByRole('group', { name: 'Plan A' }).getByLabel(/Extra net gold/).fill('125000');
  await selectorB.selectOption('DefensePost');
  await tool.getByRole('button', { name: 'Compare builds' }).press('Enter');

  await expect(resultsA.locator('[data-build-cost]')).toHaveText('500,000');
  await expect(resultsA.locator('[data-balance-label]')).toHaveText('Gold shortfall');
  await expect(resultsA.locator('[data-balance]')).toHaveText('200,000');
  await expect(resultsA.locator('[data-payback]')).toHaveText('4 min');
  await expect(resultsB.locator('[data-build-cost]')).toHaveText('100,000');
  await expect(resultsB.locator('[data-balance-label]')).toHaveText('Gold left');
  await expect(resultsB.locator('[data-balance]')).toHaveText('200,000');
  await expect(resultsB.locator('[data-payback]')).toHaveText('\u2014');

  await selectorB.selectOption('Factory');
  await expect(tool.locator('[data-comparison-results]')).toBeHidden();
  await tool.getByLabel('Ports and factories combined').fill('9');
  await tool.getByRole('button', { name: 'Compare builds' }).click();
  await expect(tool.locator('[data-build-cost]')).toHaveText(['1,000,000', '1,000,000']);

  await selectorB.selectOption('Port');
  await tool.getByRole('button', { name: 'Compare builds' }).click();
  await expect(tool.getByRole('alert')).toHaveText('Choose two different buildings.');
  await expect(selectorB).toBeFocused();
  await expect(tool.locator('[data-comparison-results]')).toBeHidden();
});
