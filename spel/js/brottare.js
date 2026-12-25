// Brottarna, kasten och kläderna. Bara data: utseendet ritas i figur.js, rörelserna i poser.js.
// stat = kraft, fart, show (summan är alltid 12, så ingen är starkare än någon annan). kast = upp, fram, bak, ner.
export const BROTTARE = {
  bjorn: { stat: [5, 3, 4], kast: ['hobal', 'ladport', 'bastuskopa', 'traskosvep'], slam: 'bastu', kropp: 'bred', hud: 0, har: ['kort', 0xe2b04a], skagg: ['fullt', 0xe2b04a], mask: null, drakt: 'badbyxor', skor: 'trasko' },
  ugo: { stat: [4, 4, 4], kast: ['ugglelyft', 'vingslag', 'nattflykt', 'klograbb'], slam: 'uggla', kropp: 'bred', hud: 1, har: null, mask: 'uggla', drakt: 'fjader', skor: 'stovel' },
  tiny: { stat: [3, 6, 3], kast: ['blixtlyft', 'askskott', 'virvel', 'gnistsvep'], slam: 'blixt', kropp: 'liten', hud: 3, har: null, mask: 'blixt', drakt: 'blixt', skor: 'stovel' },
  mira: { stat: [3, 5, 4], kast: ['rosenlyft', 'piruett', 'solfjader', 'tangosteg'], slam: 'tango', kropp: 'smal', hud: 2, har: ['tofs', 0x5a2c22], mask: null, drakt: 'ros', skor: 'stovel' },
  kurt: { stat: [6, 2, 4], kast: ['degkast', 'bakplat', 'kringla', 'mjolsvep'], slam: 'bagare', kropp: 'rund', hud: 0, har: ['kockmossa', 0xfff8ec], skagg: ['mustasch', 0x6a4028], mask: null, drakt: 'bagare', skor: 'sko' },
  dot: { stat: [3, 4, 5], kast: ['hobal', 'askskott', 'solfjader', 'gnistsvep'], slam: 'prick', kropp: 'smal', hud: 4, har: ['afro', 0x3a2622], mask: null, drakt: 'prickig', skor: 'stovel' },
  pasha: { stat: [4, 3, 5], kast: ['tronlyft', 'ladport', 'mattrull', 'tangosteg'], slam: 'tron', kropp: 'bred', hud: 3, har: ['turban', 0x7a4ca8], skagg: ['spetsig', 0x2c2024], mask: null, drakt: 'guld', skor: 'spets' },
  nettle: { stat: [3, 6, 3], kast: ['rosenlyft', 'vingslag', 'virvel', 'nasselsvep'], slam: 'nassla', kropp: 'smal', hud: 1, har: ['tofsar', 0x67a63e], mask: null, drakt: 'blad', skor: 'kanga' },
  olaf: { stat: [7, 2, 3], kast: ['stocklyft', 'yxkast', 'fallande', 'rotsvep'], slam: 'timmer', kropp: 'jatte', hud: 0, har: ['toppluva', 0xc23e3a], skagg: ['langt', 0xb46a30], mask: null, drakt: 'rutig', skor: 'kanga' },
  zaza: { stat: [3, 4, 5], kast: ['blixtlyft', 'piruett', 'solfjader', 'klograbb'], slam: 'disko', kropp: 'smal', hud: 3, har: ['tupe', 0xe05a9c], mask: null, drakt: 'disko', skor: 'platta' },
  gus: { stat: [6, 3, 3], kast: ['rorlyft', 'bakplat', 'fallande', 'traskosvep'], slam: 'rormokare', kropp: 'rund', hud: 1, har: ['keps', 0x3d6cb8], skagg: ['mustasch', 0x4a3028], mask: null, drakt: 'hangsel', skor: 'kanga' },
  velvet: { stat: [4, 4, 4], kast: ['tronlyft', 'vingslag', 'nattflykt', 'tangosteg'], slam: 'katt', kropp: 'smal', hud: 2, har: null, mask: 'katt', drakt: 'sammet', skor: 'stovel' },
  moss: { stat: [6, 2, 4], kast: ['stocklyft', 'yxkast', 'mattrull', 'rotsvep'], slam: 'troll', kropp: 'jatte', hud: 2, har: ['vild', 0x4c8a36], skagg: ['fullt', 0x4c8a36], mask: null, drakt: 'mossa', skor: 'bar' },
  comet: { stat: [3, 6, 3], kast: ['raketlyft', 'askskott', 'virvel', 'gnistsvep'], slam: 'komet', kropp: 'liten', hud: 1, har: null, mask: 'stjarna', drakt: 'rymd', skor: 'stovel' },
  brick: { stat: [7, 2, 3], kast: ['murlyft', 'ladport', 'fallande', 'mjolsvep'], slam: 'mur', kropp: 'jatte', hud: 3, har: ['hjalm', 0xf2b53a], mask: null, drakt: 'murare', skor: 'kanga' },
  lulu: { stat: [3, 5, 4], kast: ['rosenlyft', 'piruett', 'kringla', 'klograbb'], slam: 'sockervadd', kropp: 'liten', hud: 0, har: ['bollar', 0xf49ac0], mask: null, drakt: 'randig', skor: 'sko' },
  anchor: { stat: [6, 3, 3], kast: ['ankarlyft', 'natkast', 'styrbord', 'rotsvep'], slam: 'ankare', kropp: 'bred', hud: 1, har: ['sjoman', 0xfff8ec], skagg: ['fullt', 0xf0e4cc], mask: null, drakt: 'sjoman', skor: 'stovel' },
  fizz: { stat: [2, 7, 3], kast: ['blixtlyft', 'korkskott', 'virvel', 'gnistsvep'], slam: 'lask', kropp: 'liten', hud: 4, har: ['spikar', 0x6cc4e4], mask: null, drakt: 'bubblor', skor: 'sko' },
  raven: { stat: [4, 5, 3], kast: ['ugglelyft', 'vingslag', 'nattflykt', 'nasselsvep'], slam: 'korp', kropp: 'smal', hud: 1, har: null, mask: 'korp', drakt: 'natt', skor: 'stovel' },
  pickle: { stat: [4, 3, 5], kast: ['burklyft', 'korkskott', 'kringla', 'mjolsvep'], slam: 'gurka', kropp: 'rund', hud: 2, har: null, mask: 'gurka', drakt: 'gurka', skor: 'sko' },
  iris: { stat: [4, 4, 4], kast: ['tronlyft', 'natkast', 'solfjader', 'tangosteg'], slam: 'regnbage', kropp: 'smal', hud: 4, har: ['lang', 0xa874d0], mask: null, drakt: 'regnbage', skor: 'stovel' },
  tusk: { stat: [7, 3, 2], kast: ['stocklyft', 'yxkast', 'styrbord', 'rotsvep'], slam: 'valross', kropp: 'jatte', hud: 2, har: null, mask: 'valross', drakt: 'pals', skor: 'bar' },
  echo: { stat: [3, 5, 4], kast: ['raketlyft', 'piruett', 'nattflykt', 'klograbb'], slam: 'eko', kropp: 'smal', hud: 3, har: null, mask: 'fladdermus', drakt: 'rander', skor: 'stovel' },
  marble: { stat: [6, 2, 4], kast: ['murlyft', 'bakplat', 'mattrull', 'nasselsvep'], slam: 'staty', kropp: 'bred', hud: 0, har: ['lager', 0x67a63e], mask: null, drakt: 'toga', skor: 'sandal' },
  sirocco: { stat: [3, 6, 3], kast: ['raketlyft', 'vingslag', 'styrbord', 'gnistsvep'], slam: 'sandstorm', kropp: 'smal', hud: 3, har: null, mask: 'solen', drakt: 'oken', skor: 'spets' },
  duke: { stat: [4, 3, 5], kast: ['burklyft', 'natkast', 'mattrull', 'tangosteg'], slam: 'hertig', kropp: 'rund', hud: 1, har: ['hoghatt', 0x3a2622], skagg: ['mustasch', 0xb0a898], mask: null, drakt: 'frack', skor: 'spets' },
  halo: { stat: [4, 4, 4], kast: ['ankarlyft', 'korkskott', 'styrbord', 'nasselsvep'], slam: 'gloria', kropp: 'smal', hud: 4, har: ['kort', 0xfff0a0], mask: null, drakt: 'silver', skor: 'stovel' },
};
// Debutpaketets variant av Tiny Thunder spelar likadant som gratisversionen
export const START = ['bjorn'], FORSTA_MOTSTANDARE = 'ugo';
export const TITEL = 'ugo';   // den sista brottaren att vinna över till laget (nivå 44)

// Kasten: dir är svepets riktning, koreo rörelsen i poser.js, varv och hojd gör varianterna olika.
export const KAST = {
  hobal: ['upp', 'lyft'], ugglelyft: ['upp', 'press'], blixtlyft: ['upp', 'lyft', 1], rosenlyft: ['upp', 'plan', 1], degkast: ['upp', 'plan', 2], tronlyft: ['upp', 'press'], stocklyft: ['upp', 'press', 1], rorlyft: ['upp', 'lyft'], raketlyft: ['upp', 'raket'], murlyft: ['upp', 'lyft'], ankarlyft: ['upp', 'plan', 3], burklyft: ['upp', 'raket'],
  ladport: ['fram', 'rep'], vingslag: ['fram', 'rep', 1], askskott: ['fram', 'axel'], piruett: ['fram', 'sving', 1], bakplat: ['fram', 'axel'], yxkast: ['fram', 'sving', 2], natkast: ['fram', 'sving', 3], korkskott: ['fram', 'axel', 1],
  bastuskopa: ['bak', 'suplex'], nattflykt: ['bak', 'suplex'], virvel: ['bak', 'brygga', 1], solfjader: ['bak', 'brygga'], kringla: ['bak', 'suplex', 1], mattrull: ['bak', 'rull'], fallande: ['bak', 'suplex'], styrbord: ['bak', 'rull', 1],
  traskosvep: ['ner', 'svep'], klograbb: ['ner', 'kna'], gnistsvep: ['ner', 'svep', 1], tangosteg: ['ner', 'flip'], mjolsvep: ['ner', 'svep'], nasselsvep: ['ner', 'flip', 1], rotsvep: ['ner', 'kna'],
};
export const RIKT = ['upp', 'fram', 'bak', 'ner'];
export const kastFor = (id, dir) => BROTTARE[id].kast[RIKT.indexOf(dir)];
export const riktFor = (k) => KAST[k][0];

// ---------- omklädningsrummet: 60 saker ----------
// pris i biljetter, 0 = ingår från början, 'kop' = bara i Maskerade legender, 'hemlig' = vinns genom att avslöja en maskerad brottare
export const MASKER = { ingen: 0, uggla: 'hemlig', blixt: 'hemlig', katt: 'hemlig', stjarna: 'hemlig', korp: 'hemlig', gurka: 'hemlig', valross: 'hemlig', fladdermus: 'hemlig', solen: 'hemlig', rav: 25, panda: 35, haj: 45, robot: 55, tomte: 60, drake: 80, tiger: 'kop', demon: 'kop', eld: 'kop', skelett: 'kop', bi: 'kop', lejon: 'kop', is: 'kop', kung: 'kop' };
export const DRAKTER = { egen: 0, rod: 15, bla: 15, gron: 20, stjarnor: 25, tigerrand: 30, lagor: 35, hjarta: 35, camo: 40, skjorta: 45, zebra: 50, neon: 60, guldig: 80, galax: 90, tigerdrakt: 'kop', rustning: 'kop', eldskjorta: 'kop', bendrakt: 'kop', honung: 'kop', kungsrod: 'kop', isdrakt: 'kop', juvel: 'kop' };
export const ENTREER = { enkel: 0, konfetti: 20, rok: 30, bubblor: 35, gnistor: 45, hons: 50, traktor: 65, ballonger: 70, fyrverkeri: 90, eldport: 'kop', guldregn: 'kop', is: 'kop', disko: 'kop' };
export const STIL = { mask: MASKER, drakt: DRAKTER, entre: ENTREER };
export const STILBEHOV = Object.values(STIL).flatMap((o) => Object.values(o)).filter((p) => typeof p === 'number').reduce((a, b) => a + b, 0);
// vem som bär vilken hemlig mask
export const BARARE = Object.fromEntries(Object.entries(BROTTARE).filter(([, b]) => b.mask).map(([k, b]) => [b.mask, k]));

// ---------- rivaliteterna: fyra kvällar var, den sista är uppgörelsen ----------
export const RIVALER = ['ugo', 'kurt', 'pasha', 'velvet', 'olaf', 'raven', 'brick', 'tusk', 'echo', 'duke'];
export const RIVALKAPITEL = 4;
// ---------- veckans gala: en regel per vecka ----------
export const REGLER = ['dubbelpublik', 'tung', 'snabb', 'barakast', 'hogljud', 'enkling', 'jatte', 'spegel'];
