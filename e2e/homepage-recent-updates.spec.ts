import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';

const cases = [
  { lang: 'en', title: 'Recently Updated' },
  { lang: 'zh', title: '最近更新' },
  { lang: 'fr', title: 'Mises à jour récentes' },
  { lang: 'de', title: 'Kürzlich aktualisiert' },
  { lang: 'nl', title: 'Recent bijgewerkt' },
] as const;

function expectedUpdates(lang: string) {
  const prefix = lang === 'en' ? '/' : `/${lang}/`;
  return ['guides', 'strategies', 'maps', 'changelog'].flatMap((collection) => {
    const directory = new URL(`../src/content/${collection}/${lang}/`, import.meta.url);
    return readdirSync(directory).filter((name) => /\.mdx?$/.test(name)).flatMap((name) => {
      const metadata = readFileSync(new URL(name, directory), 'utf8').split(/^---\s*$/m)[1] ?? '';
      const date = metadata.match(/^updatedDate:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1]
        ?? metadata.match(/^pubDate:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
      if (!date || /^draft:\s*true\s*$/m.test(metadata) || /^releaseStatus:\s*["']?not-released\b/m.test(metadata)) return [];
      return [{ date, path: `${prefix}${collection}/${name.replace(/\.mdx?$/, '')}/` }];
    });
  }).sort((a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path)).slice(0, 20);
}

test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

for (const { lang, title } of cases) {
  test(`homepage[${lang}] exposes dated updates as crawlable links`, async ({ page }) => {
    await page.goto(lang === 'en' ? '/' : `/${lang}/`, { waitUntil: 'domcontentloaded' });

    const section = page.getByRole('region', { name: title, exact: true });
    await expect(section).toBeVisible();
    const groups = section.locator('[data-update-day]');
    const expected = expectedUpdates(lang);
    await expect(section.getByRole('link')).toHaveCount(20);
    const dates = [...new Set(expected.map(({ date }) => date))];
    await expect(groups).toHaveCount(dates.length);
    for (const [index, date] of dates.entries()) {
      const group = groups.nth(index);
      await expect(group.locator('h3 > time')).toHaveAttribute('datetime', date);
      const links = group.getByRole('link');
      const paths = expected.filter((entry) => entry.date === date).map((entry) => entry.path);
      await expect(links).toHaveCount(paths.length);
      for (const [linkIndex, path] of paths.entries()) {
        await expect(links.nth(linkIndex)).toHaveAttribute('href', path);
        await expect(links.nth(linkIndex)).not.toHaveText('');
      }
    }
    expect(await section.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    const firstList = groups.first().getByRole('list');
    await expect(firstList).toHaveCSS('grid-template-columns', /^\d+(?:\.\d+)?px$/);
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(firstList).toHaveCSS('grid-template-columns', /^\d+(?:\.\d+)?px \d+(?:\.\d+)?px$/);
    expect(await section.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    await section.getByRole('link').first().click();
    await expect(page).toHaveURL(new URL(expected[0].path, page.url()).href);
  });
}
