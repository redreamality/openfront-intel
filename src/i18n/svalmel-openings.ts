import type { Lang } from './index';

export const svalmelRegions = [
  { id: 'west', x: 28, y: 49 },
  { id: 'north', x: 52, y: 17 },
  { id: 'center', x: 55, y: 54 },
] as const;

type RegionId = (typeof svalmelRegions)[number]['id'];

type OpeningCopy = {
  title: string;
  mapAlt: string;
  note: string;
  fields: [string, string, string];
  status: string;
  empty: string;
  regions: Record<RegionId, [name: string, firstMove: string, nextExit: string, risk: string]>;
};

export const svalmelOpeningCopy: Record<Lang, OpeningCopy> = {
  en: {
    title: 'Compare Svalmel openings',
    mapAlt: 'Svalmel terrain map, with the western, northern, and central islands marked',
    note: 'Example areas, not fixed spawn tiles. Check the live lobby and recheck the coast in Compact.',
    fields: ['First move', 'Next exit', 'Main risk'],
    status: 'Selected regions',
    empty: 'No regions selected.',
    regions: {
      west: ['Western mainland', 'Take a wide inland pocket before extending down the southern peninsula.', 'Keep an eastern shore toward the central channel as a later crossing option.', 'A rival on the same landmass can take the neck or turn a long coastal strip into a second front.'],
      north: ['Northern island', 'Consolidate the broad middle of the island before chasing the thin northern tips.', 'Look south across the water for a landing with room to expand. Keep an alternate coast if it is contested.', 'If a local rival pins you to a peninsula, a crossing becomes expensive before the home island is secure.'],
      center: ['Central island', 'Take the central island’s usable interior and keep troops off exposed tips until the core is secure.', 'Scout the west and southeast shores for distinct landings. Sail only toward a shore you can hold.', 'Limited local land makes an early rival or a denied landing harder to recover from.'],
    },
  },
  zh: {
    title: '对比 Svalmel 开局',
    mapAlt: 'Svalmel 地形图，标出了西部陆块、北岛和中央岛',
    note: '标记是示例区域，不是固定出生格。以当前大厅为准；精简模式下需要重新确认海岸。',
    fields: ['第一步', '后续出口', '主要风险'],
    status: '已选区域',
    empty: '未选择区域。',
    regions: {
      west: ['西部陆块', '先拿下较宽的内陆地带，再沿南部半岛推进。', '保留朝向中央水道的东岸，作为日后的渡海路线。', '同陆块对手可能抢先卡住狭窄地段，或让狭长的海岸变成第二条战线。'],
      north: ['北岛', '先稳住岛中央较宽的地带，不急着追到北侧狭长的岛尖。', '向南侦察有纵深的登陆点；若该处有人争夺，就保留另一段出海岸线。', '如果被同岛对手压在半岛上，岛内局势还没稳住，渡海代价就会变高。'],
      center: ['中央岛', '先占住岛内可扩张的地带，核心没稳住前别把兵铺到外侧尖角。', '分别查看西面和东南面的登陆点，只向能够守住的海岸出发。', '本岛土地有限；过早遇到对手或登陆被封锁时，回旋余地更小。'],
    },
  },
  fr: {
    title: 'Comparer les ouvertures sur Svalmel',
    mapAlt: 'Carte du terrain de Svalmel, avec la grande île de l’ouest et les îles du nord et du centre',
    note: 'Les repères indiquent des zones, pas des cases de départ fixes. Vérifiez la partie en cours et le littoral en mode Compact.',
    fields: ['Premier mouvement', 'Sortie suivante', 'Risque principal'],
    status: 'Zones sélectionnées',
    empty: 'Aucune zone sélectionnée.',
    regions: {
      west: ['Grande île de l’ouest', 'Prenez d’abord une large poche intérieure, avant de descendre vers la péninsule du sud.', 'Gardez une côte à l’est, face au chenal central, pour une éventuelle traversée.', 'Un rival sur la même île peut prendre le passage étroit ou ouvrir un second front le long d’une côte trop étirée.'],
      north: ['Île du nord', 'Consolidez la partie large de l’île avant de vous étirer vers ses pointes au nord.', 'Cherchez au sud une côte où un débarquement permet de poursuivre l’expansion. Gardez un autre accès à la mer en cas de contestation.', 'Si un rival vous enferme sur une péninsule, la traversée devient coûteuse avant même que votre île soit sûre.'],
      center: ['Île centrale', 'Occupez l’intérieur et gardez vos troupes loin des pointes exposées tant que votre noyau n’est pas solide.', 'Repérez deux débarquements distincts, à l’ouest et au sud-est. Ne traversez que vers une côte que vous pourrez tenir.', 'Le manque de terres rend un rival précoce ou un débarquement bloqué plus difficile à surmonter.'],
    },
  },
  de: {
    title: 'Svalmel-Starts vergleichen',
    mapAlt: 'Geländekarte von Svalmel mit markierter westlicher Hauptinsel, Nordinsel und zentraler Insel',
    note: 'Die Markierungen zeigen Beispielgebiete, keine festen Startfelder. Prüfe die aktuelle Lobby und im Kompaktmodus auch die Küstenlinie.',
    fields: ['Erster Zug', 'Nächster Ausweg', 'Größtes Risiko'],
    status: 'Ausgewählte Gebiete',
    empty: 'Keine Gebiete ausgewählt.',
    regions: {
      west: ['Westliche Hauptinsel', 'Sichere zunächst ein breites Gebiet im Inland, bevor du auf die südliche Halbinsel vorstößt.', 'Halte dir einen Küstenabschnitt am östlichen Kanal für eine spätere Überfahrt offen.', 'Ein Gegner auf derselben Insel kann die Engstelle besetzen oder deinen langen Küstenstreifen zur zweiten Front machen.'],
      north: ['Nordinsel', 'Sichere zuerst die breite Inselmitte, statt bis in die schmalen Nordspitzen vorzurücken.', 'Suche südlich der Insel eine Landestelle mit Platz zum Weiterziehen. Halte eine andere Küste offen, falls sie umkämpft ist.', 'Drängt dich ein Gegner auf eine Halbinsel, wird die Überfahrt teuer, noch bevor deine Heimatinsel sicher ist.'],
      center: ['Zentrale Insel', 'Besetze das nutzbare Inselinnere. Halte Truppen von den exponierten Spitzen fern, bis dein Kerngebiet gesichert ist.', 'Suche getrennte Landestellen im Westen und Südosten. Fahre nur zu einer Küste, die du halten kannst.', 'Wenig eigenes Land erschwert die Erholung nach einem frühen Angriff oder einer blockierten Landung.'],
    },
  },
  nl: {
    title: 'Vergelijk openingen op Svalmel',
    mapAlt: 'Terreinkaart van Svalmel met het westelijke hoofdeiland, het noordelijke eiland en het centrale eiland gemarkeerd',
    note: 'Dit zijn voorbeeldgebieden, geen vaste starttegels. Controleer de actuele lobby en bekijk de kust opnieuw in Compact.',
    fields: ['Eerste zet', 'Volgende uitweg', 'Grootste risico'],
    status: 'Geselecteerde gebieden',
    empty: 'Geen gebieden geselecteerd.',
    regions: {
      west: ['Westelijk hoofdeiland', 'Pak eerst een breed stuk binnenland voordat je verder het zuidelijke schiereiland op trekt.', 'Houd een kuststrook in het oosten vrij voor een latere oversteek naar het centrale kanaal.', 'Een rivaal op hetzelfde eiland kan de landengte innemen of van een lange kuststrook een tweede front maken.'],
      north: ['Noordelijk eiland', 'Stel het brede midden van het eiland veilig voordat je naar de smalle noordelijke uitlopers trekt.', 'Zoek ten zuiden van het eiland een landingsplaats met uitbreidingsruimte. Houd een andere kust vrij als de eerste optie betwist wordt.', 'Als een rivaal je op een schiereiland vastzet, wordt oversteken duur terwijl je thuiseiland nog niet veilig is.'],
      center: ['Centraal eiland', 'Neem het bruikbare binnenland in en houd troepen weg van blootgestelde uitlopers totdat je kern stevig staat.', 'Zoek afzonderlijke landingsplekken in het westen en zuidoosten. Vaar alleen naar een kust die je kunt houden.', 'Met weinig eigen land kom je moeilijker terug van een vroege rivaal of een geblokkeerde landing.'],
    },
  },
};
