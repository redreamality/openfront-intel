import { expect, test } from '@playwright/test';
import { latestOpenFrontRelease } from '../src/config/openfront-release';

const homepageCases = [
  {
    lang: 'en',
    path: '/',
    prefix: '/',
  },
  {
    lang: 'zh',
    path: '/zh/',
    prefix: '/zh/',
  },
  {
    lang: 'fr',
    path: '/fr/',
    prefix: '/fr/',
  },
  {
    lang: 'de',
    path: '/de/',
    prefix: '/de/',
  },
  {
    lang: 'nl',
    path: '/nl/',
    prefix: '/nl/',
  },
] as const;

for (const homepageCase of homepageCases) {
  test(`homepage[${homepageCase.lang}] prioritizes current player decisions before raw numbers`, async ({ page }) => {
    await page.goto(homepageCase.path, { waitUntil: 'domcontentloaded' });

    const main = page.locator('main');
    await expect(main.getByRole('heading', { level: 1 })).toBeVisible();

    const hero = main.locator(':scope > section').first();
    const latestHref = `${homepageCase.prefix}changelog/${latestOpenFrontRelease.series}/`;
    const firstMatchHref = `${homepageCase.prefix}guides/first-match/`;
    const heroLatestLink = hero.locator(`a[href="${latestHref}"]`);
    await expect(heroLatestLink).toHaveCount(1);
    await expect(heroLatestLink).toContainText(latestOpenFrontRelease.series);
    await expect(hero.locator('.tag-chip')).toContainText(latestOpenFrontRelease.displayVersion);
    await expect(hero.locator(`a[href="${firstMatchHref}"]`)).toHaveCount(1);

    const priority = main.locator('[data-home-priority]');
    await expect(priority).toBeVisible();
    await expect(priority.getByRole('heading', { level: 2 })).toBeVisible();

    const links = priority.locator('[data-home-priority-link]');
    await expect(links).toHaveCount(4);
    expect(await links.evaluateAll((elements) => elements.map((element) => element.getAttribute('data-priority-id')))).toEqual([
      'latest',
      'first-match',
      'shortcuts',
      'economy',
    ]);

    const expectedHrefs = [
      `${homepageCase.prefix}changelog/${latestOpenFrontRelease.series}/`,
      `${homepageCase.prefix}guides/first-match/`,
      `${homepageCase.prefix}shortcuts/`,
      `${homepageCase.prefix}mechanics/economy/`,
    ];
    for (let index = 0; index < expectedHrefs.length; index += 1) {
      await expect(links.nth(index)).toHaveAttribute('href', expectedHrefs[index]);
    }
    await expect(links.first()).toContainText(latestOpenFrontRelease.displayVersion);
    await expect(links.first()).toContainText('Safari');

    const contentOrder = await main.evaluate((element) =>
      [...element.querySelectorAll('[data-home-priority], [data-home-browse], [data-home-reference]')].map((section) => {
        if (section.hasAttribute('data-home-priority')) return 'priority';
        if (section.hasAttribute('data-home-browse')) return 'browse';
        return 'reference';
      }),
    );
    expect(contentOrder).toEqual(['priority', 'browse', 'reference']);

    const browse = main.locator('[data-home-browse]');
    const browseLinks = browse.locator('a.card');
    const browseHrefs = [
      `${homepageCase.prefix}mechanics/`,
      `${homepageCase.prefix}database/`,
      `${homepageCase.prefix}maps/`,
      `${homepageCase.prefix}strategies/`,
      `${homepageCase.prefix}guides/`,
    ];
    await expect(browseLinks).toHaveCount(browseHrefs.length);
    for (const href of browseHrefs) {
      await expect(browse.locator(`a[href="${href}"]`)).toHaveCount(1);
    }

    await expect(main.locator('[data-home-reference]')).toBeVisible();
    const sources = main.locator('[data-home-reference] [data-provenance-panel]');
    await expect(sources.getByRole('link', { name: /^Config\.ts/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/openfrontio\/OpenFrontIO\/blob\/[^/]+\/packages\/engine-lib\/src\/configuration\/Config\.ts$/,
    );
    await expect(sources.getByRole('link', { name: /^Game\.ts/ })).toHaveAttribute(
      'href', /^https:\/\/github\.com\/openfrontio\/OpenFrontIO\/blob\/[^/]+\/packages\/engine\/src\/game\/Game\.ts$/,
    );

    await links.first().click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(new RegExp(`${homepageCase.prefix}changelog/${latestOpenFrontRelease.series}/$`));
  });
}
