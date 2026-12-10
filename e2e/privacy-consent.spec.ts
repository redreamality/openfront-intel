import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { ADSENSE_PUBLISHER_ID, getAdSenseScriptUrl, getGoogleCmpScriptUrl } from '../src/config/adsense';
import { PVUV_SCRIPT_SRC, PVUV_SITE_ID, PVUV_API } from '../src/config/pvuv';

const adsTxt = readFileSync(new URL('../public/ads.txt', import.meta.url), 'utf8');
const adSenseScriptUrl = getAdSenseScriptUrl();

for (const path of ['/', '/zh/', '/fr/', '/de/', '/nl/']) {
  test(`${path} includes the global AdSense loader`, async ({ page }) => {
    await page.route('https://pagead2.googlesyndication.com/**', route => route.abort());
    await page.goto(path, { waitUntil: 'domcontentloaded' });

    const adSenseScript = page.locator('head > script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    await expect(adSenseScript).toHaveCount(1);
    await expect(adSenseScript).toHaveAttribute('src', adSenseScriptUrl);
    await expect(adSenseScript).toHaveAttribute('async', '');
    await expect(adSenseScript).toHaveAttribute('crossorigin', 'anonymous');
  });
}

for (const path of ['/', '/zh/', '/fr/', '/de/', '/nl/']) {
  test(`${path} includes the deferred PVUV analytics loader`, async ({ page }) => {
    // PVUV is fetched from a third-party host; keep the test offline like the
    // AdSense and CMP specs and assert only the rendered markup.
    await page.route('**://www.pvuv.ai/**', route => route.abort());
    await page.route('**://in.pvuv.ai/**', route => route.abort());
    await page.goto(path, { waitUntil: 'domcontentloaded' });

    const pvuvScript = page.locator('head > script[src="https://www.pvuv.ai/f.js"]');
    await expect(pvuvScript).toHaveCount(1);
    await expect(pvuvScript).toHaveAttribute('defer', '');
    await expect(pvuvScript).toHaveAttribute('data-site', PVUV_SITE_ID);
    await expect(pvuvScript).toHaveAttribute('data-api', PVUV_API);
    expect(PVUV_SCRIPT_SRC).toBe('https://www.pvuv.ai/f.js');
  });
}

test('analytics stays disabled until the visitor opts in', async ({ page }) => {
  // Stub the PVUV queue so the test can observe consent calls without network.
  await page.addInitScript(() => {
    const calls: string[] = [];
    (window as unknown as { __pvuvConsentCalls: string[] }).__pvuvConsentCalls = calls;
    const originalPvuv = (window as unknown as { pvuv?: (...args: unknown[]) => void }).pvuv;
    (window as unknown as { pvuv: (...args: unknown[]) => void }).pvuv = (...args: unknown[]) => {
      if (args[0] === 'consent') calls.push(String(args[1]));
      originalPvuv?.(...args);
    };
  });
  await page.route('**://www.pvuv.ai/**', route => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const banner = page.getByTestId('consent-banner');
  await expect(banner).toBeVisible();
  await expect(page.locator('script[data-openfront-analytics]')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => (
    (window as unknown as { __pvuvConsentCalls: string[] }).__pvuvConsentCalls
  ))).toEqual([]);

  await banner.getByRole('button', { name: 'Essential only' }).click();
  await expect(banner).toBeHidden();
  await expect(page.locator('script[data-openfront-analytics]')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('openfront-intel-consent-v1'))).toBe('essential');
  await expect.poll(() => page.evaluate(() => (
    (window as unknown as { __pvuvConsentCalls: string[] }).__pvuvConsentCalls
  ))).toEqual(['denied']);

  await page.getByTestId('manage-consent').click();
  await expect(banner).toBeVisible();

  await banner.getByRole('button', { name: 'Allow analytics' }).click();
  await expect(banner).toBeHidden();
  await expect(page.locator('script[data-openfront-analytics]')).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('openfront-intel-consent-v1'))).toBe('analytics');
  await expect.poll(() => page.evaluate(() => (
    (window as unknown as { __pvuvConsentCalls: string[] }).__pvuvConsentCalls
  ))).toEqual(['denied', 'granted']);

  await page.getByTestId('manage-consent').click();
  await expect(banner).toBeVisible();
  await banner.getByRole('button', { name: 'Essential only' }).click();
  await expect(banner).toBeHidden();
  await expect(page.locator('script[data-openfront-analytics]')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('openfront-intel-consent-v1'))).toBe('essential');
  await expect.poll(() => page.evaluate(() => (
    (window as unknown as { __pvuvConsentCalls: string[] }).__pvuvConsentCalls
  ))).toEqual(['denied', 'granted', 'denied']);
  await expect(page.evaluate(() => (
    window as typeof window & { 'ga-disable-G-7R6FVF17YG'?: boolean }
  )['ga-disable-G-7R6FVF17YG'])).resolves.toBe(true);
});

test('stored privacy choice persists and localized policy link is correct', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('openfront-intel-consent-v1', 'essential');
  });

  await page.goto('/zh/', { waitUntil: 'domcontentloaded' });

  const banner = page.getByTestId('consent-banner');
  await expect(banner).toBeHidden();
  await page.getByTestId('manage-consent').click();
  await expect(banner).toBeVisible();
  await expect(banner.getByRole('link', { name: '查看隐私政策' })).toHaveAttribute('href', '/zh/privacy/');
});

test('Google CMP loader uses the ads.txt publisher id when explicitly enabled', async ({ page }) => {
  expect(adsTxt).toContain(`google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT`);

  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const cmpScript = page.locator('script[data-google-cmp]');
  await expect(cmpScript).toHaveCount(1);
  await expect(cmpScript).toHaveAttribute('data-publisher-id', ADSENSE_PUBLISHER_ID);
  await expect(cmpScript).toHaveAttribute('data-official-src', getGoogleCmpScriptUrl());
  await expect(page.locator('iframe[name="googlefcPresent"][data-google-cmp-marker="true"]')).toHaveCount(1);
  await expect(page.evaluate(() => (
    window as typeof window & { __openfrontGoogleCmpStubLoaded?: boolean }
  ).__openfrontGoogleCmpStubLoaded)).resolves.toBe(true);
});

const pvuvDisclosureCases = [
  {
    path: '/privacy/',
    phrases: ['PVUV analytics', 'pvuv.ai', '_pv_'],
  },
  {
    path: '/fr/privacy/',
    phrases: ['Statistiques PVUV', 'pvuv.ai', '_pv_'],
  },
  {
    path: '/nl/privacy/',
    phrases: ['PVUV-analytics', 'pvuv.ai', '_pv_'],
  },
  {
    path: '/de/privacy/',
    phrases: ['PVUV-Analyse', 'pvuv.ai', '_pv_'],
  },
  {
    path: '/zh/privacy/',
    phrases: ['PVUV 分析', 'pvuv.ai', '_pv_'],
  },
];

for (const disclosureCase of pvuvDisclosureCases) {
  test(`${disclosureCase.path} discloses the PVUV analytics provider`, async ({ page }) => {
    await page.goto(disclosureCase.path, { waitUntil: 'domcontentloaded' });
    const main = page.locator('main');
    for (const phrase of disclosureCase.phrases) {
      await expect(main).toContainText(phrase);
    }
  });
}

const adDisclosureCases = [
  {
    path: '/privacy/',
    phrases: ['place or read cookies', 'web beacons', 'Google-certified consent management platform'],
  },
  {
    path: '/fr/privacy/',
    phrases: ['déposer ou lire des cookies', 'balises web', 'plateforme de gestion du consentement certifiée par Google'],
  },
  {
    path: '/nl/privacy/',
    phrases: ['cookies plaatsen of lezen', 'webbakens', 'door Google gecertificeerd toestemmingsbeheerplatform'],
  },
  {
    path: '/de/privacy/',
    phrases: ['Cookies setzen oder lesen', 'Web-Beacons', 'von Google zertifizierte Consent-Management-Plattform'],
  },
  {
    path: '/zh/privacy/',
    phrases: ['放置或读取 Cookie', '网络信标', 'Google 认证的同意管理平台'],
  },
];

for (const disclosureCase of adDisclosureCases) {
  test(`${disclosureCase.path} discloses third-party advertising data use`, async ({ page }) => {
    await page.goto(disclosureCase.path, { waitUntil: 'domcontentloaded' });
    const main = page.locator('main');
    for (const phrase of disclosureCase.phrases) {
      await expect(main).toContainText(phrase);
    }
  });
}
