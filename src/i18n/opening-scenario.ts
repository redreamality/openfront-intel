import type { Lang } from './index';

export const openingChoices = ['push', 'ally', 'redirect'] as const;
export type OpeningChoice = (typeof openingChoices)[number];

type ScenarioCopy = {
  title: string;
  prompt: string;
  takeawayLabel: string;
  takeaway: string;
  choices: Record<OpeningChoice, readonly [label: string, feedback: string, next: string]>;
  borderAnchor: string;
};

export const openingScenarioCopy: Record<Lang, ScenarioCopy> = {
  en: {
    title: 'Practice: Your route to the coast is blocked',
    prompt: 'A stronger neighbor takes the only strip of land between you and the coast. There is still unclaimed land behind your core, and you have troops in reserve. What do you do next?',
    takeawayLabel: 'Default move:',
    takeaway: 'Take the safer neutral land first. Revisit the coast when the route offers a clear payoff and you can hold it.',
    choices: {
      push: ['Push for the coast', 'The coast could open trade, but attacking now spends your reserve and may leave you defending a thin corridor. Reconsider if the neighbor is stretched, the coast serves a specific route, and you can stop at a defensible border.', 'Read the land combat guide'],
      ally: ['Ask for an alliance', 'An accepted alliance can quiet this border and buy time to expand elsewhere. It does not hand you the coast. Keep troops in reserve while the request is pending, and watch the border if the agreement ends.', 'Check how alliances work'],
      redirect: ['Expand into neutral land', 'This is the lower-risk move here. Take a small patch that improves your border shape without touching another strong neighbor. Check reserves and the minimap before the next push; you can still negotiate for a quiet flank.', 'Review the border checklist'],
    },
    borderAnchor: 'the-border-audit',
  },
  zh: {
    title: '情境练习：通往海岸的路被堵了',
    prompt: '一个兵力更强的邻居抢占了你与海岸之间唯一的狭长地带。你的核心领土后方还有中立地，你也留了预备兵力。下一步怎么走？',
    takeawayLabel: '优先选择：',
    takeaway: '先拿风险较低的中立地。等出海有明确收益，而且能守住路线时，再考虑争夺海岸。',
    choices: {
      push: ['继续争夺海岸', '海岸可能开通贸易，但现在进攻会消耗预备兵力，即使拿下也可能要守一条狭长走廊。等邻居兵力分散、海岸有明确用途，且能在好守的边界收手时，再考虑动手。', '阅读陆战指南'],
      ally: ['先发出结盟请求', '对方同意后，这条边界可能暂时安稳，让你有空向其他方向扩张，但结盟不会把海岸让给你。等待答复时保留预备兵力，同盟结束时再检查边界。', '查看同盟机制'],
      redirect: ['改向中立地扩张', '这是当前风险较低的走法。少量占地，让边界更紧凑，别因此碰上另一个强敌。下一次扩张前先看预备兵力和小地图，也可以同时争取侧翼停战。', '回看边界检查清单'],
    },
    borderAnchor: '边界审计',
  },
  fr: {
    title: 'Mise en situation : la route vers la côte est bloquée',
    prompt: 'Un voisin plus fort prend la seule bande de terre qui vous sépare de la côte. Il reste du terrain neutre derrière votre cœur territorial et vous avez des troupes en réserve. Que faites-vous ?',
    takeawayLabel: 'À privilégier :',
    takeaway: 'Prenez d’abord le terrain neutre le moins risqué. Revenez vers la côte si elle offre un débouché précis et que vous pouvez tenir l’accès.',
    choices: {
      push: ['Forcer l’accès à la côte', 'La côte peut ouvrir une route commerciale, mais attaquer maintenant entame votre réserve et risque de vous laisser un couloir étroit à défendre. Réévaluez si le voisin disperse ses forces, si la côte a un usage précis et si la nouvelle frontière est tenable.', 'Lire le guide du combat terrestre'],
      ally: ['Proposer une alliance', 'Si le voisin accepte, cette frontière peut s’apaiser et vous laisser du temps pour vous étendre ailleurs. Vous n’obtenez pas la côte pour autant. Gardez une réserve pendant l’attente et surveillez la frontière à la fin de l’accord.', 'Voir les règles des alliances'],
      redirect: ['S’étendre sur le terrain neutre', 'C’est le choix le moins risqué ici. Prenez une petite zone qui rend votre frontière plus compacte sans vous exposer à un autre voisin puissant. Vérifiez vos réserves et la minicarte avant la prochaine poussée ; vous pouvez aussi chercher à apaiser le flanc.', 'Revoir la liste de contrôle des frontières'],
    },
    borderAnchor: 'laudit-des-frontières',
  },
  de: {
    title: 'Übung: Der Weg zur Küste ist versperrt',
    prompt: 'Ein stärkerer Nachbar besetzt den einzigen Landstreifen zwischen dir und der Küste. Hinter deinem Kerngebiet gibt es noch neutrales Land, und du hast Truppen in Reserve. Was tust du als Nächstes?',
    takeawayLabel: 'Erste Wahl:',
    takeaway: 'Nimm zuerst das sicherere neutrale Land. Plane den Vorstoß zur Küste erst, wenn sich der Zugang klar lohnt und du ihn halten kannst.',
    choices: {
      push: ['Zur Küste vorstoßen', 'Die Küste kann Handel eröffnen, aber ein Angriff verbraucht jetzt deine Reserve und kann einen schmalen Korridor hinterlassen. Überdenke den Vorstoß, wenn der Nachbar seine Truppen verteilt hat, du die Küste für eine konkrete Route brauchst und die neue Grenze halten kannst.', 'Zum Leitfaden für Landkämpfe'],
      ally: ['Ein Bündnis vorschlagen', 'Nimmt der Nachbar an, kann die Grenze ruhiger werden und dir Zeit für Expansion anderswo geben. Die Küste bekommst du dadurch nicht. Halte Truppen zurück, solange die Antwort aussteht, und prüfe die Grenze erneut, wenn das Bündnis endet.', 'Die Bündnisregeln nachlesen'],
      redirect: ['Ins neutrale Land expandieren', 'Das ist hier die risikoärmere Wahl. Nimm ein kleines Gebiet, das deine Grenze kompakter macht, ohne einen weiteren starken Nachbarn zu berühren. Prüfe Reserven und Minikarte vor dem nächsten Vorstoß; du kannst parallel über Ruhe an der Flanke verhandeln.', 'Die Grenzprüfung durchgehen'],
    },
    borderAnchor: 'die-grenzprüfung',
  },
  nl: {
    title: 'Oefening: De weg naar de kust is geblokkeerd',
    prompt: 'Een sterkere buur bezet de enige strook land tussen jou en de kust. Achter je kerngebied ligt nog neutraal land en je hebt troepen in reserve. Wat doe je nu?',
    takeawayLabel: 'Eerste keuze:',
    takeaway: 'Pak eerst het veiligere neutrale land. Richt je weer op de kust zodra de route een duidelijk voordeel biedt en je haar kunt verdedigen.',
    choices: {
      push: ['Doorstoten naar de kust', 'De kust kan handel opleveren, maar een aanval kost nu je reserve en kan je met een smalle corridor opzadelen. Overweeg het opnieuw als de buur zijn troepen moet verdelen, de kust een concrete route opent en je de nieuwe grens kunt houden.', 'Lees de handleiding voor landgevechten'],
      ally: ['Een alliantie voorstellen', 'Als de buur instemt, kan het rustiger worden aan deze grens en kun je elders uitbreiden. De kust krijg je er niet bij. Houd troepen achter de hand terwijl je op antwoord wacht en let opnieuw op de grens als de alliantie afloopt.', 'Bekijk hoe allianties werken'],
      redirect: ['Uitbreiden naar neutraal land', 'Dit is hier de minst riskante zet. Neem een klein stuk land dat je grens compacter maakt, zonder bij een andere sterke buur uit te komen. Kijk voor de volgende stap naar je reserve en de minimap; intussen kun je ook over rust aan je flank onderhandelen.', 'Bekijk de grenscontrole'],
    },
    borderAnchor: 'de-grenscontrole',
  },
};
