export type FeaturedGuidePlacement = 'header' | 'card' | 'footer';

export const featuredGuide = {
  slug: 'what-do-factories-do',
  placement: 'header' as FeaturedGuidePlacement,
};

export const topics = {
  start: { en: 'Getting started', zh: '新手入门', fr: 'Premiers pas', de: 'Einstieg', nl: 'Aan de slag' },
  factories: { en: 'Factories & railways', zh: '工厂与铁路', fr: 'Usines et chemins de fer', de: 'Fabriken und Bahn', nl: 'Fabrieken en spoor' },
  economy: { en: 'Economy & trade', zh: '经济与贸易', fr: 'Économie et commerce', de: 'Wirtschaft und Handel', nl: 'Economie en handel' },
  combat: { en: 'Combat & expansion', zh: '战斗与扩张', fr: 'Combat et expansion', de: 'Kampf und Expansion', nl: 'Gevechten en uitbreiding' },
  naval: { en: 'Naval warfare', zh: '海战与登陆', fr: 'Guerre navale', de: 'Seekrieg', nl: 'Zeeoorlog' },
  maps: { en: 'Maps & lobbies', zh: '地图与大厅', fr: 'Cartes et salons', de: 'Karten und Lobbys', nl: 'Kaarten en lobby’s' },
  teams: { en: 'Teams & diplomacy', zh: '团队与外交', fr: 'Équipes et diplomatie', de: 'Teams und Diplomatie', nl: 'Teams en diplomatie' },
  endgame: { en: 'Nukes & endgame', zh: '核武与残局', fr: 'Nucléaire et fin de partie', de: 'Atomwaffen und Endspiel', nl: 'Kernwapens en eindspel' },
  ranked: { en: 'Ranked & clans', zh: '排位与战队', fr: 'Classement et clans', de: 'Rangliste und Clans', nl: 'Ranglijst en clans' },
  profile: { en: 'Accounts & replays', zh: '账号与回放', fr: 'Comptes et replays', de: 'Konten und Replays', nl: 'Accounts en herhalingen' },
};
