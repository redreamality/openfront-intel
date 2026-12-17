import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
async function loadModule(path) {
  const output = ts.transpileModule(await readFile(resolve(ROOT, path), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(output.outputText).toString('base64')}`);
}

const { latestOpenFrontRelease, v37OpenFrontRelease, v36OpenFrontRelease: release } = await loadModule('src/config/openfront-release.ts');
const { ui } = await loadModule('src/i18n/ui.ts');
const contracts = [
  { lang: 'en', headings: [/^Direct answer/, /^What should/, /^Which fixes/],
    warning: /v36\.2 changes that latter warning back to solid red/,
    queue: /FFA Rating from OFstats replaces the ranked FFA queue/,
    guests: /Guests can play shared saves/,
    thresholds: /10% to 99\.9%.*80%.*default/is },
  { lang: 'zh', headings: [/^直接答案/, /^下一局/, /^哪些修复/],
    warning: /v36\.2 把后一种恢复为实心红色/,
    queue: /FFA Rating 取代旧排位 FFA 队列/,
    guests: /访客可以游玩别人分享的存档/,
    thresholds: /10% 至 99\.9%.*默认仍是 80%/is },
  { lang: 'fr', headings: [/^Réponse directe/, /^Que faut/, /^Quelles corrections/],
    warning: /v36\.2 rétablit le rouge fixe/,
    queue: /FFA Rating, fourni par OFstats, remplace la file FFA classée/,
    guests: /visiteurs peuvent jouer aux sauvegardes partagées/,
    thresholds: /10 % à 99,9 %.*80 %.*défaut/is },
  { lang: 'de', headings: [/^Direkte Antwort/, /^Was solltest/, /^Welche Korrekturen/],
    warning: /v36\.2 verwendet dafür wieder durchgehendes Rot/,
    queue: /FFA Rating von OFstats ersetzt die bisherige Ranked-FFA-Warteschlange/,
    guests: /Gäste können geteilte Spielstände spielen/,
    thresholds: /10 % bis 99,9 %.*80 %.*Standard/is },
  { lang: 'nl', headings: [/^Direct antwoord/, /^Wat moet/, /^Welke correcties/],
    warning: /v36\.2 maakt dat laatste weer egaal rood/,
    queue: /FFA Rating van OFstats vervangt de ranked-FFA-wachtrij/,
    guests: /Gasten mogen gedeelde saves spelen/,
    thresholds: /10% tot 99,9%.*80% standaard/is },
];
const patchFacts = {
  en: ['Gameplay', 'renewal prompt', 'water nukes', 'private-lobby', 'leaderboard', 'Privacy Policy'],
  zh: ['Gameplay', '续期提示', '水上核爆', '私人大厅', '排行榜', '隐私政策'],
  fr: ['Gameplay', 'renouvellement', "sur l'eau", 'salon privé', 'classement', 'confidentialité'],
  de: ['Gameplay', 'Erneuerungsaufforderung', 'Wasser-Kernexplosionen', 'privaten Lobbys', 'Rangliste', 'Datenschutzerklärung'],
  nl: ['Gameplay', 'alliantieprompt', 'op water', 'privélobby', 'ranglijst', 'privacybeleid'],
};

const retainedStoreFacts = {
  en: ['Featured', 'default', 'countdown', 'See all', 'cannot buy', 'already own', 'empty On sale'],
  zh: ['Featured', '默认', '倒计时', 'See all', '没有任何可购买', '已经拥有', '空的 On sale'],
  fr: ['Featured', 'désormais', 'compte à rebours', 'See all', 'ne pouvez rien acheter', 'possédez déjà', 'On sale vide'],
  de: ['Featured', 'standardmäßig', 'Countdown', 'See all', 'nichts', 'bereits gehört', 'leer'],
  nl: ['Featured', 'standaard', 'afteller', 'See all', 'niets', 'al bezitten', 'leeg On sale'],
};
const retainedPlayerCardFacts = {
  en: ['player cards', 'backgrounds', 'stat trackers', 'titles', 'end screen', 'player panel', 'lobby', 'December 1–14, 2026', 'live total', 'homepage', 'Donating', 'GOSH Charity pack'],
  zh: ['玩家卡片', '背景', '统计追踪器', '称号', '结算画面', '玩家面板', '大厅', '2026 年 12 月 1 日至 14 日', '实时筹款总额', '首页', '捐赠', 'GOSH Charity 礼包'],
  fr: ['cartes de joueur', 'fonds', 'compteurs de statistiques', 'titres', 'écran de fin', 'panneau du joueur', 'salon', '1er au 14 décembre 2026', 'total en direct', 'accueil', 'Un don', 'pack GOSH Charity'],
  de: ['Spielerkarten', 'Hintergründen', 'Statistikzählern', 'Titeln', 'Ergebnisbildschirm', 'Spielerpanel', 'Lobby', '1. bis 14. Dezember 2026', 'Spendenstand live', 'Spielstartseite', 'spendet', 'GOSH Charity-Paket'],
  nl: ['spelerskaarten', 'achtergronden', 'statistiektellers', 'titels', 'eindscherm', 'spelerspaneel', 'lobby', '1 tot en met 14 december 2026', 'actuele donatietotaal', 'startpagina', 'doneert', 'GOSH Charity-pakket'],
};
const historicalPatchFacts = {
  en: ['GOSH Charity pack', 'Inventory', 'reloaded', 'after donating'],
  zh: ['GOSH Charity 礼包', '库存', '刷新', '捐赠'],
  fr: ['pack GOSH Charity', 'inventaire', 'recharger', 'après un don'],
  de: ['GOSH Charity-Paket', 'Inventar', 'Neuladen', 'nach einer Spende'],
  nl: ['GOSH Charity-pakket', 'inventaris', 'vernieuwen', 'na een donatie'],
};
const currentPatchFacts = {
  en: ['Reduce motion', 'Notifications size', 'leaderboard', 'Jingle Jam', 'attack ratio'],
  zh: ['减少动态效果', '通知大小', '排行榜', 'Jingle Jam', '攻击比例'],
  fr: ['Réduire les animations', 'Taille des notifications', 'classement', 'Jingle Jam', 'ratio d’attaque'],
  de: ['Weniger Bewegung', 'Benachrichtigungsgröße', 'Rangliste', 'Jingle-Jam', 'Angriffsverhältnis'],
  nl: ['Beweging verminderen', 'Meldingsgrootte', 'ranglijst', 'Jingle Jam', 'aanvalsratio'],
};
const soloAndTradeFacts = {
  en: ['published custom maps', 'scenario editor access', 'attack-triggered embargo'],
  zh: ['已发布的自定义地图', '场景编辑器权限', '因攻击产生的禁运'],
  fr: ['cartes personnalisées publiées', 'éditeur de scénarios', 'embargo causé par une attaque'],
  de: ['veröffentlichte eigene Karten', 'Zugang zum Szenario-Editor', 'durch einen Angriff ausgelöste Embargo'],
  nl: ['gepubliceerde aangepaste kaarten', 'toegang tot de scenario-editor', 'embargo door een aanval'],
};
const cardAndMapFacts = {
  en: ['own any card background', 'free trackers', 'Wins, Games and Win %', 'flag no longer', 'Los Angeles, Hong Kong, China and Qing China', 'donation statement'],
  zh: ['任意卡片背景', '免费', '胜场、对局场次和胜率', '不再显示旗帜', '洛杉矶、香港、中国和清朝中国', '捐赠声明'],
  fr: ['n’importe quel fond', 'gratuitement', 'victoires, de parties jouées et de taux de victoire', 'plus de drapeau', 'Los Angeles, Hong Kong, de la Chine et de la Chine des Qing', 'sur les dons'],
  de: ['beliebiger Spielerkartenhintergrund', 'kostenlose', 'Siege, Spiele und Siegquote', 'Flagge entfällt', 'Los Angeles, Hongkong, China und Qing-China', 'Spendenhinweis'],
  nl: ['willekeurige kaartachtergrond', 'gratis tellers', 'overwinningen, gespeelde wedstrijden en winstpercentage', 'geen vlag meer', 'Los Angeles, Hongkong, China en Qing-China', 'donatieverklaring'],
};
const retainedBotFacts = {
  en: ['bot detector', 'verification', 'lobby joins', 'reliable'],
  zh: ['bot detector', '验证', '大厅', '可靠'],
  fr: ['détecteur de bots', 'vérifications', 'salons', 'fiablement'],
  de: ['Bot-Detektor', 'Prüfungen', 'Lobbys', 'zuverlässiger'],
  nl: ['botdetector', 'verificaties', 'lobby', 'betrouwbaarder'],
};
let failed = 0;
for (const contract of contracts) {
  const path = `src/content/changelog/${contract.lang}/${release.series}.mdx`;
  const source = await readFile(resolve(ROOT, path), 'utf8');
  const document = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!document) throw new Error(`Missing frontmatter: ${path}`);
  const [, frontmatter, body] = document;
  const directAnswer = body.replace(/\r\n/g, '\n').trim().split('\n\n')
    .find((paragraph) => !paragraph.startsWith('#')) ?? '';
  const field = (key) => {
    const match = frontmatter.match(new RegExp(`^${key}:\\s*(?:"([^"]*)"|'([^']*)'|(.+))$`, 'm'));
    return (match?.[1] ?? match?.[2] ?? match?.[3] ?? '').trim();
  };
  const headings = [...body.matchAll(/^## (.+)$/gm)];
  const sections = headings.map((heading, index) =>
    body.slice(heading.index + heading[0].length, headings[index + 1]?.index ?? body.length));
  const clean = (text) => text.replace(/https?:\/\/\S+/g, ' ').replace(/<[^>]+>/g, ' ');
  const count = (text) => contract.lang === 'zh'
    ? [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(clean(text))]
      .filter(({ isWordLike }) => isWordLike).length
    : (clean(text).match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length ?? 0);
  const counts = sections.map(count);
  const checks = [
    ['latest series', release.series === 'v36'],
    ['version', field('version') === release.series],
    ['released', field('releaseStatus') === 'released'],
    ['tags', field('tags') === '[changelog, balance, features]'],
    ['category', field('category') === (contract.lang === 'zh' ? '版本笔记' : 'Release Notes')],
    ['title', field('title').includes(release.displayVersion)],
    ['description', field('description').includes(release.displayVersion)],
    ['home CTA placeholder', ui[contract.lang]['home.cta.latest'].includes('{series}')],
    ['three sections', sections.length === 3],
    ...contract.headings.map((pattern, index) => [`heading ${index + 1}`, pattern.test(headings[index]?.[1] ?? '')]),
    ...counts.map((value, index) => [`section ${index + 1} >=401 (${value})`, value >= 401]),
    ['current warning overrides original flash', contract.warning.test(body)],
    ['FFA Rating replaces old queue', contract.queue.test(body)],
    ['guest shared save access', contract.guests.test(body)],
    ['private threshold and default', contract.thresholds.test(body)],
    ['current patch in direct answer', directAnswer.includes(release.displayVersion)
      && historicalPatchFacts[contract.lang].every(signal => directAnswer.includes(signal))],
    ['v36.4 six patch facts', patchFacts[contract.lang].every(signal => body.includes(signal))],
    ['v36.11 player card, maps and charity statement', cardAndMapFacts[contract.lang].every(signal => sections[0].includes(signal))],
    ['v36.10 player card, fundraiser and hosted cap retained', sections[0].includes('Jingle') &&
      sections[0].includes('500') && retainedPlayerCardFacts[contract.lang].every(signal => sections[0].includes(signal))],
    ['v36.9 store and offer facts retained', retainedStoreFacts[contract.lang].every(signal => body.includes(signal))],
    ['v36.7 bot and lobby facts retained', retainedBotFacts[contract.lang].every(signal => body.includes(signal))],
    ['build preference and shortcut answer', body.includes('Cycle Build Multiplier on Hotkey')
      && body.includes(`](/${contract.lang === 'en' ? '' : contract.lang + '/'}shortcuts/)`)],
    ['v36.3 facts', ['Plutonium', '500', 'Activity', 'boat', 'ship'].every((signal) => body.includes(signal))],
    ['shared release facts', ['Saved games', 'Continue', 'OFstats', 'Atlas', 'World 4000',
      'Giant World', 'World 10000', 'The Box', '210', '50', 'ZQSD', 'SAM'].every((signal) => body.includes(signal))],
    ['current source', body.includes(`](${release.releaseUrl})`)],
    ['series sources', ['v0.36.0', 'v0.36.1', 'v0.36.2', 'v0.36.3', 'v0.36.4', 'v0.36.5', 'v0.36.7', 'v0.36.8', 'v0.36.9', 'v0.36.10', 'v0.36.11'].every((tag) =>
      body.includes(`](https://github.com/openfrontio/OpenFrontIO/releases/tag/${tag})`))],
    ['no inherited v35 patch claims', !body.includes('v0.35.')],
    ['no third-level section bypass', !/^### /m.test(body)],
  ];
  const errors = checks.filter(([, pass]) => !pass).map(([label]) => label);
  if (errors.length) {
    failed++;
    console.error(`FAIL ${path}: ${errors.join('; ')}`);
  } else {
    console.log(`PASS ${path}: ${counts.join('/')} words; zh uses Intl.Segmenter isWordLike`);
  }
}
console.log(`${contracts.length - failed}/${contracts.length} historical contracts pass for ${release.tag}`);
const localizedScopes = {
  en: ['public FFA', 'weighted allied tiles', 'allied structure', 'anonymous mode', 'White Sea'],
  zh: ['公开 FFA', '加权格', '盟友建筑', '匿名模式', '白海'],
  fr: ['FFA public', 'cases alliées pondérées', 'structure alliée', 'mode anonyme', 'mer Blanche'],
  de: ['öffentlichen FFA', 'gewichtete Felder', 'verbündetes Bauwerk', 'anonymen Teamlobbys', 'Weißes Meer'],
  nl: ['openbare FFA', 'gewogen tegels', 'geallieerd gebouw', 'anonieme modus', 'Witte Zee'],
};
for (const latest of [v37OpenFrontRelease, latestOpenFrontRelease]) {
const before = failed;
const is38 = latest.series === 'v38';
for (const { lang } of contracts) {
  const path = `src/content/changelog/${lang}/${latest.series}.mdx`;
  const source = (await readFile(resolve(ROOT, path), 'utf8')).replaceAll('\r\n', '\n');
  const [, frontmatter, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  if (!frontmatter) throw new Error(`Missing frontmatter: ${path}`);
  const fields = frontmatter.split('\n');
  const sections = body.trim().split(/^#{2,6} .+\n/gm).slice(1);
  const directAnswer = body.replace(/^import .+\n/gm, '').trim().split('\n\n')
    .find(paragraph => !paragraph.startsWith('#')) ?? '';
  const counts = sections.map(text => {
    const clean = text.replace(/https?:\/\/[^\s)]+|<[^>]+>/g, ' ');
    return lang === 'zh'
      ? [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(clean)].filter(s => s.isWordLike).length
      : (clean.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length ?? 0);
  });
  const checks = [
    ['frontmatter', [
      `version: ${latest.series}`, 'releaseStatus: released', 'tags: [changelog, balance, features]',
      `category: ${lang === 'zh' ? '版本笔记' : 'Release Notes'}`,
    ].every(line => fields.includes(line))],
    ['metadata version', ['title', 'description'].every(key =>
      fields.some(line => line.startsWith(`${key}:`) && line.includes(latest.displayVersion)))],
    ['section word counts', counts.length > 0 && counts.every(count => count >= 401)],
    ['current source and preceding series', body.includes(`](${latest.releaseUrl})`) &&
      body.includes(`](/${lang === 'en' ? '' : `${lang}/`}changelog/${is38 ? 'v37' : 'v36'}/)`)],
    ['current patch in direct answer', directAnswer.includes(latest.displayVersion) &&
      directAnswer.includes(latest.releaseUrl)],
    ...(is38 ? [
      ['v38 queues and gameplay', ['1v1', '2v2', '250', 'Clan Wars', 'FFA', '30', 'MIRV', 'SAM',
        'Torngat', '85', 'XP', 'Caps', 'Steam'].every(signal => body.includes(signal))],
    ] : [
    ['v37.6 patch facts and contextual answers', ['Safari', 'MIRV', 'HUD', '24',
      `](/${lang === 'en' ? '' : `${lang}/`}guides/create-private-custom-game/)`,
      `](/${lang === 'en' ? '' : `${lang}/`}guides/seekable-replay-viewer/)`,
    ].every(signal => body.includes(signal))],
    ['v37.5 map-view fix scope', ['1,024', '1.024', '1 024'].some(signal => body.includes(signal))
      && /scenario editor|场景编辑器|éditeur de scénarios|Szenario-Editor|scenario-editor/i.test(body)],
    ['v37.3 solo and streaming scope', ['Crowd Control', 'Deluxe', ...soloAndTradeFacts[lang].slice(0, 2)]
      .every(signal => body.includes(signal))],
    ['attack embargo scope', body.includes(soloAndTradeFacts[lang][2])],
    ['v37.2 patch facts retained', body.includes('](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.2)')
      && currentPatchFacts[lang].slice(0, 4).every(signal => body.includes(signal))],
    ['released scope', [...localizedScopes[lang], 'HUD', '25', '150', '1000', '27', '43', '115', '125', 'MIRV', 'GIF', 'PNG']
      .every(signal => body.includes(signal)) && !/Steam Workshop/i.test(body)],
    ]),
  ];
  const errors = checks.filter(([, pass]) => !pass).map(([label]) => label);
  if (errors.length) failed++;
  console[errors.length ? 'error' : 'log'](`${errors.length ? 'FAIL' : 'PASS'} ${path}: ${counts.join('/')} words ${errors.join('; ')}`);
}
console.log(`${contracts.length - failed + before}/${contracts.length} contracts pass for ${latest.tag}`);
}
if (failed) process.exitCode = 1;
