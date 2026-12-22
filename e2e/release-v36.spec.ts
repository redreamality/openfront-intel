import { expect, test } from '@playwright/test';
import { latestOpenFrontRelease, v36OpenFrontRelease, v37OpenFrontRelease } from '../src/config/openfront-release';

const cases = [
  { prefix: '/', warning: 'solid red', guest: 'Guests can play shared saves', renewal: 'renewal prompt', patch: ['Reduce motion', 'Notifications size', 'Jingle Jam'] },
  { prefix: '/zh/', warning: '实心红色', guest: '访客可以游玩别人分享的存档', renewal: '续期提示', patch: ['减少动态效果', '通知大小', 'Jingle Jam'] },
  { prefix: '/fr/', warning: 'rouge fixe', guest: 'visiteurs peuvent jouer aux sauvegardes partagées', renewal: 'renouvellement', patch: ['Réduire les animations', 'Taille des notifications', 'Jingle Jam'] },
  { prefix: '/de/', warning: 'durchgehendes Rot', guest: 'Gäste können geteilte Spielstände spielen', renewal: 'Erneuerungsaufforderung', patch: ['Weniger Bewegung', 'Benachrichtigungsgröße', 'Jingle-Jam'] },
  { prefix: '/nl/', warning: 'egaal rood', guest: 'Gasten mogen gedeelde saves spelen', renewal: 'alliantieprompt', patch: ['Beweging verminderen', 'Meldingsgrootte', 'Jingle Jam'] },
];
const patchFacts: Record<string, { inventory: string; dates: string; stats: string }> = {
  '/': { inventory: 'Inventory', dates: 'December 1–14, 2026', stats: 'Wins, Games and Win %' },
  '/zh/': { inventory: '库存', dates: '2026 年 12 月 1 日至 14 日', stats: '胜场、对局场次和胜率' },
  '/fr/': { inventory: 'inventaire', dates: '1er au 14 décembre 2026', stats: 'victoires, de parties jouées et de taux de victoire' },
  '/de/': { inventory: 'Inventar', dates: '1. bis 14. Dezember 2026', stats: 'Siege, Spiele und Siegquote' },
  '/nl/': { inventory: 'inventaris', dates: '1 tot en met 14 december 2026', stats: 'overwinningen, gespeelde wedstrijden en winstpercentage' },
};
const v375Signals: Record<string, string> = {
  '/': '1,024',
  '/zh/': '1,024',
  '/fr/': '1 024',
  '/de/': '1.024',
  '/nl/': '1.024',
};

for (const item of cases) {
  test(`v38 release flow ${item.prefix} preserves historical release scope`, async ({ page }) => {
    await page.goto(item.prefix, { waitUntil: 'domcontentloaded' });
    const link = page.locator('[data-home-priority-link][data-priority-id="latest"]');
    await expect(link).toContainText(latestOpenFrontRelease.displayVersion);
    await expect(link).toContainText('2v2');
    await expect(link).toContainText('MIRV');
    await link.click();
    await expect(page).toHaveURL(`${test.info().project.use.baseURL}${item.prefix}changelog/v38/`);
    await expect(page).toHaveTitle(new RegExp(latestOpenFrontRelease.displayVersion.replaceAll('.', '\\.')));
    await expect(page).not.toHaveTitle(/…/);
    const current = page.locator('main');
    await expect(current.locator('h1')).toContainText(latestOpenFrontRelease.displayVersion);
    await expect(current.locator('.prose p').first()).toContainText(latestOpenFrontRelease.displayVersion);
    await expect(current.locator('.prose p').first()).toContainText('MIRV');
    await expect(current.locator(`.prose a[href="${item.prefix}guides/mirv/"]`)).toBeVisible();
    await expect(current.locator('.prose p').first().locator(`a[href="${latestOpenFrontRelease.releaseUrl}"]`)).toBeVisible();
    await expect(current.locator(`[data-provenance-panel] a[href="${latestOpenFrontRelease.releaseUrl}"]`)).toBeVisible();
    await expect(current.locator('.prose')).toContainText('Clan Wars');
    await expect(current.locator('.prose')).toContainText('Deluxe');
    for (const slug of ['ofstats-read-your-stats', 'nuke-flight-trajectory']) {
      await expect(current.locator(`.prose a[href="${item.prefix}guides/${slug}/"]`)).toBeVisible();
    }
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await current.locator(`.prose a[href="${item.prefix}changelog/v37/"]`).click();
    await expect(current.locator('.prose')).toContainText('Safari');
    const v373Summary = current.locator('.prose p').filter({
      has: page.locator('a[href="https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.3"]'),
    }).filter({ hasText: 'Deluxe' });
    await expect(v373Summary).toContainText('Crowd Control');
    for (const signal of ['HUD', 'FFA', '25', '150', '1000', '20', '115', '125', 'GIF', 'PNG', ...item.patch]) {
      await expect(current.locator('.prose')).toContainText(signal);
    }
    await expect(current.locator('.prose')).toContainText(v375Signals[item.prefix]);
    await expect(current.locator(`[data-provenance-panel] a[href="${v37OpenFrontRelease.releaseUrl}"]`)).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await current.locator(`.prose a[href="${item.prefix}changelog/v36/"]`).click();
    await expect(page).toHaveURL(`${test.info().project.use.baseURL}${item.prefix}changelog/v36/`);
    const { inventory, dates, stats } = patchFacts[item.prefix];
    const main = page.locator('main');
    await expect(page).toHaveTitle(/v36\.12/);
    await expect(page).not.toHaveTitle(/…/);
    await expect(main.locator('h1')).toContainText(v36OpenFrontRelease.displayVersion);
    await expect(main.locator('.prose p').first()).toContainText(v36OpenFrontRelease.displayVersion);
    await expect(main.locator('.prose p').first()).toContainText(inventory);
    await expect(main.locator('.prose p').first()).toContainText('GOSH Charity');
    await expect(main.locator('.prose p').nth(1)).toContainText(stats);
    await expect(main.locator('.prose p').nth(1)).toContainText(item.prefix === '/zh/' ? '洛杉矶' : 'Los Angeles');
    await expect(main.locator('.prose p').nth(2)).toContainText(dates);
    await expect(main.locator('.prose p').nth(2)).toContainText('500');
    await expect(main.locator('.prose')).toContainText('See all');
    await expect(main).toContainText(item.warning);
    await expect(main).toContainText(item.guest);
    await expect(main).toContainText(item.renewal);
    await expect(main).toContainText('Cycle Build Multiplier on Hotkey');
    await expect(main.locator('.prose a[href="' + item.prefix + 'shortcuts/"]').first()).toBeVisible();
    for (const text of ['Saved games', 'Continue', 'OFstats', 'World 4000', 'World 10000', '210', 'Plutonium', 'Activity', 'boat', 'ship']) {
      await expect(main).toContainText(text);
    }
    await expect(main.locator(`[data-provenance-panel] a[href="${v36OpenFrontRelease.releaseUrl}"]`)).toBeVisible();

    await page.goto(`${item.prefix}changelog/v35/`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toContainText('v35.10');
    await expect(page.locator('[data-provenance-panel] a[href="https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.35.10"]')).toBeVisible();

    await page.goto(`${item.prefix}guides/create-private-custom-game/`, { waitUntil: 'domcontentloaded' });
    const guide = page.locator('main .prose');
    await expect(guide.locator('p').first()).toContainText('500');
    await expect(guide.locator('p').first()).toContainText('210');
    await expect(guide.locator('a[href="https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.36.3"]')).toBeVisible();
    await expect(guide.locator('a[href="' + item.prefix + 'changelog/v36/"]')).toBeVisible();
    await expect(guide).toContainText('2026');
    await expect(guide).toContainText('Steam Deluxe');
    await expect(guide).toContainText(v37OpenFrontRelease.tag);

    await page.goto(`${item.prefix}guides/seekable-replay-viewer/`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main .prose code').filter({ hasText: '?player=PUBLIC_ID' })).toBeVisible();
  });
}
