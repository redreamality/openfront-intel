import type { Lang } from './ui';
import type { EngagementTarget } from '../config/priority-engagement';

export const priorityHeading: Record<Lang, string> = {
  en: 'Your next decision', zh: '下一步怎么选？', fr: 'Votre prochaine décision',
  de: 'Deine nächste Entscheidung', nl: 'Je volgende beslissing',
};

type Labels = [en: string, zh: string, fr: string, de: string, nl: string];
export const priorityLanguageIndex: Record<Lang, number> = { en: 0, zh: 1, fr: 2, de: 3, nl: 4 };

export const priorityLabels: Record<EngagementTarget, Labels> = {
  opening: ['Try a blocked-coast opening', '练习出海口被堵的开局', 'Tester un départ sans accès à la mer', 'Einen Start ohne freien Seezugang üben', 'Oefen een start met geblokkeerde kust'],
  map: ['Compare two starts on Svalmel', '对比 Svalmel 的两个出生区', 'Comparer deux départs sur Svalmel', 'Zwei Starts auf Svalmel vergleichen', 'Vergelijk twee starts op Svalmel'],
  cost: ['Compare two builds against your budget', '按预算对比两种建筑', 'Comparer le coût de deux bâtiments', 'Zwei Bauten mit deinem Budget vergleichen', 'Vergelijk twee bouwwerken met je budget'],
  touch: ['Practise the phone controls', '练习手机触控', 'S’entraîner aux commandes tactiles', 'Die Touch-Steuerung üben', 'Oefen de aanraakbediening'],
  mobile: ['Check how to play on your phone', '查看手机上的游玩方式', 'Vérifier comment jouer sur mobile', 'Prüfen, wie du am Handy spielen kannst', 'Bekijk hoe je op je telefoon speelt'],
  alternatives: ['Compare mobile alternatives', '对比手机替代玩法', 'Comparer les alternatives mobiles', 'Mobile Alternativen vergleichen', 'Vergelijk mobiele alternatieven'],
  setup: ['Set up a private match', '设置私人对局', 'Configurer une partie privée', 'Eine private Partie einrichten', 'Stel een privématch in'],
  ai: ['Practise against the AI', '用 AI 对局练习', 'S’entraîner contre l’IA', 'Gegen die KI üben', 'Oefen tegen de AI'],
  keys: ['Find a keyboard shortcut', '查找快捷键', 'Trouver un raccourci clavier', 'Ein Tastenkürzel nachschlagen', 'Zoek een sneltoets op'],
  practice: ['Review a decision in a replay', '用回放复盘一次决策', 'Revoir une décision dans un replay', 'Eine Entscheidung im Replay prüfen', 'Bekijk een beslissing terug in een replay'],
  modes: ['Check which rules apply to your mode', '核对当前模式适用的规则', 'Vérifier les règles de votre mode', 'Die Regeln für deinen Spielmodus prüfen', 'Bekijk de regels voor jouw modus'],
  release: ['See what changed in the latest release', '查看最新正式版的变化', 'Voir les changements de la dernière version', 'Änderungen der neuesten Version nachlesen', 'Bekijk de wijzigingen in de nieuwste versie'],
  economy: ['Plan your gold and troop growth', '规划金币和兵力增长', 'Planifier vos réserves d’or et de troupes', 'Gold- und Truppenwachstum planen', 'Plan je groei in goud en troepen'],
  factory: ['Choose between a port and a factory', '在港口和工厂之间做选择', 'Choisir entre un port et une usine', 'Zwischen Hafen und Fabrik wählen', 'Kies tussen een haven en een fabriek'],
  rail: ['Plan a working train route', '规划一条有效的铁路路线', 'Planifier une liaison ferroviaire viable', 'Eine brauchbare Zugstrecke planen', 'Plan een bruikbare treinroute'],
  land: ['Work out why a land push stalls', '找出陆地推进卡住的原因', 'Comprendre pourquoi une offensive piétine', 'Eine festgefahrene Landoffensive einschätzen', 'Onderzoek waarom een landaanval vastloopt'],
  boats: ['Plan a transport landing', '规划运输船登陆', 'Préparer un débarquement', 'Eine Landung mit Transportbooten planen', 'Plan een landing met transportschepen'],
  comparison: ['Compare Doomsday and Overtime', '对比末日与加时机制', 'Comparer Doomsday et Overtime', 'Doomsday und Overtime vergleichen', 'Vergelijk Doomsday en Overtime'],
  overtime: ['Decide when to contest Overtime', '判断何时为加时争地', 'Décider quand agir avant l’Overtime', 'Entscheiden, wann du vor Overtime handeln musst', 'Bepaal wanneer je voor Overtime moet handelen'],
  maps: ['Find a map strategy', '查找地图攻略', 'Trouver une stratégie par carte', 'Eine Kartenstrategie finden', 'Vind een kaartstrategie'],
  pool: ['Look up the map pool', '查阅地图库', 'Consulter le catalogue des cartes', 'Den Kartenkatalog durchsuchen', 'Bekijk de kaartenlijst'],
  buildings: ['Look up structure stats', '查阅建筑数据', 'Consulter les statistiques des bâtiments', 'Gebäudewerte nachschlagen', 'Zoek gebouwstatistieken op'],
  official: ['Start with the tutorial', '从教程开始', 'Commencer par le tutoriel', 'Mit dem Tutorial beginnen', 'Begin met de tutorial'],
};
