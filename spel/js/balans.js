// Alla siffror som styr tempot i Slam Town. Ändra här, mät sedan om med balansagenten (se HANDOVER.md).
export const BORJA = { mynt: 0, biljett: 10 };
const MIN = 60, TIM = 3600;

// ---------- kassan ----------
// En vanlig match ger KASSA mynt vid nivå noll. Varje köpt nivå i arenan gör kassan två procent större.
export const KASSA = 400, PER_NIVA = 1.02, PER_ARENA = 1.04;
export const VINST = 1, FORLUST = 0.62, SHOW = [0.86, 0.92, 0.98, 1.04, 1.1, 1.16]; // efter antal stjärnor för showen
export const KASTMYNT = 12, KASTMYNT_TAK = 12;                                      // publikens småmynt under matchen, i andel av KASSA/400
export const FORSTA = 600;                                                          // första matchen ger alltid minst så här mycket
export const LANGD = { vanlig: 1, tag: 1.1, stege: 1.05, kaos: 1.15, gala: 1.2, boss: 1.15, final: 1.4 }; // hur mycket mer en längre match ger
export const KAVAJ = 1.5;
export const BORTA = { matcher: 6, tak: 8 * TIM };                                  // souvenirerna säljer sig själva: så många matchers kassa per dygn, högst 8 timmar åt gången

// ---------- arenans sex delar ----------
export const DELAR = ['laktare', 'ljus', 'korv', 'ring', 'entre', 'affisch'], MAXNIVA = 25;
const DELPRIS = { laktare: 940, affisch: 990, korv: 1040, ring: 1100, entre: 1160, ljus: 1220 }, DYRARE = 1.155, BILLIGT = [0.5, 0.75];
export const delpris = (k, n) => { const p = DELPRIS[k] * DYRARE ** n * (BILLIGT[n] || 1), s = p < 2000 ? 10 : p < 20000 ? 50 : 100; return Math.round(p / s) * s; };
// var femte nivå är ett riktigt bygge som tar tid. Delarna är förskjutna så att alla aldrig byggs samtidigt
export const BYGGTID = [60, 10 * MIN, 45 * MIN, 2 * TIM, 6 * TIM];
const SKJUT = { laktare: 0, affisch: 1, korv: 2, ring: 0, entre: 1, ljus: 2 };
export const byggtid = (k, n) => { const i = (n - 3 - SKJUT[k]) / 5; return Number.isInteger(i) && i >= 0 ? BYGGTID[i] : 0; };

// ---------- arenorna ----------
export const ARENOR = [
  { k: 'ladan', niva: 1, pris: 0, plats: 24 },
  { k: 'bygdegarden', niva: 11, pris: 6200, plats: 90 },
  { k: 'stadshallen', niva: 23, pris: 14500, plats: 320 },
  { k: 'hamnen', niva: 31, pris: 26000, plats: 900 },
  { k: 'domen', niva: 39, pris: 45000, plats: 2400 },
];

// ---------- fansen ----------
export const FANS = { vinst: 12, forlust: 8, perNiva: 0.02, show: 0.06 };
export const SISTANIVA = 44;
// hur många fans bolaget behöver för att nå nivå n. De första går fort, sedan ungefär två om dagen
const STEGF = (n) => (n <= 2 ? 10 : n <= 4 ? 30 : Math.round(46 * (1 + 0.055 * (n - 5))));
const KRAV = [0, 0]; for (let n = 2; n <= SISTANIVA + 1; n++) KRAV[n] = KRAV[n - 1] + STEGF(n);
export const fanskrav = (n) => KRAV[Math.min(n, SISTANIVA + 1)];

// vad som är nytt på varje nivå: nya sätt att spela, brottare, arenor och lägen
export const NYTT = {
  2: ['brottare:tiny'], 3: ['blockera'], 4: ['uppdrag'], 5: ['entre'], 6: ['omkladning'], 7: ['gym', 'brottare:mira'], 8: ['brottare:kurt'], 9: ['rival'], 10: ['brottare:dot'],
  11: ['arena:bygdegarden'], 12: ['rephopp'], 13: ['gala'], 14: ['brottare:pasha'], 15: ['tag'], 16: ['brottare:nettle'], 17: ['boss'], 18: ['brottare:olaf'], 19: ['stege'], 20: ['brottare:zaza'],
  21: ['masker'], 22: ['brottare:gus'], 23: ['arena:stadshallen'], 24: ['brottare:velvet'], 25: ['kaos'], 26: ['brottare:moss'], 27: ['final'], 28: ['brottare:comet'], 29: ['brottare:brick'], 30: ['brottare:lulu'],
  31: ['arena:hamnen'], 32: ['brottare:anchor'], 33: ['brottare:fizz'], 34: ['brottare:raven'], 35: ['brottare:pickle'], 36: ['brottare:iris'], 37: ['brottare:tusk'], 38: ['brottare:echo'], 39: ['arena:domen'], 40: ['brottare:marble'],
  41: ['brottare:sirocco'], 42: ['brottare:duke'], 43: ['brottare:halo'], 44: ['titel'],
};
export const nivaFor = (vad) => +Object.keys(NYTT).find((n) => NYTT[n].includes(vad)) || 1;

// ---------- gymmet ----------
export const TRANTID = BYGGTID, GRENAR = ['kraft', 'fart', 'show'], TRANSTEG = 5;
export const TRANVINST = 0.04;                                                      // varje steg gör grenen fyra procent bättre

// ---------- biljetterna ----------
export const HOPP = [[60, 2], [600, 6], [2700, 15], [7200, 29], [21600, 62]];
// priset för att hoppa över sek sekunder, linjärt mellan trappstegen
export const hoppris = (sek) => { if (sek <= 0) return 0; if (sek <= 60) return 2; for (let i = 1; i < HOPP.length; i++) if (sek <= HOPP[i][0]) { const [a, p] = HOPP[i - 1], [b, q] = HOPP[i]; return Math.max(1, Math.ceil(p + (sek - a) / (b - a) * (q - p))); } return 62; };
export const BILJETT = { niva: 4, guide: 5, uppdrag: 2, allaUppdrag: 3, gala: 6, rival: 12, boss: 8, mask: 4, dubblett: 20 };
export const GAVA = [{ b: 4 }, { m: 1 }, { b: 6 }, { m: 1.2 }, { b: 8 }, { m: 1.5 }, { b: 15 }];   // m = matchers kassa, b = biljetter
export const SVIT = { per: 0.05, tak: 0.5 };                                       // extra mynt i dagsgåvan per dag i rad. En missad dag tar bara bort en dag

// ---------- uppdragen ----------
export const UPPDRAG = { matcher: 3, kast: 10, block: 5, onskan: 4, slam: 3, vinster: 2, bygg: 2 };
export const UPPDRAGMYNT = 0.18;                                                   // andel av en matchs kassa

// ---------- köpen i App Store ----------
export const KOP = { debut: { biljett: 300, brottare: 'comet', mask: 'blixt' }, kavaj: { kassa: KAVAJ }, legender: { stil: 20 }, bunt: { biljett: 100 }, lada: { biljett: 900 }, svit: { biljett: 600, kassa: KAVAJ, stil: 20 } };
export const ERBJUD = { pass: 3, timmar: 72, bortaMatcher: 2 };

// ---------- matchen ----------
export const MATCH = {
  liv: 250, slag: 5, tungt: 9, kast: 16, slam: 42, hopp: 14, publik: 100,
  pinGrans: 0.2, takt: 0.78, fonster: 0.2,
};
// motståndarens skicklighet stiger mjukt med bolagets nivå
export const motstand = (niva) => { const n = Math.min(niva, SISTANIVA), q = n / SISTANIVA; return { svar: 0.12 + q * 0.68, liv: 1.36 + q * 0.34, skada: n <= 1 ? 1.4 : n <= 4 ? 2.4 : 3.4 + q * 0.2, vind: 0.8 - q * 0.36, takt: n <= 1 ? 1.35 : 1 - q * 0.2 }; };

// ---------- vännerna ----------
export const BOSSLAG = { mal: 2500, biljett: 5 };                                  // skada tillsammans i veckan, och belöningen en gång i veckan
export const HEJA = { del: 0.12, tak: 5 };                                         // andel av en matchs kassa per hejarop, högst fem om dagen
export const ENTREPUBLIK = 7;                                                      // så mycket fylls publikmätaren per slag i takt i entrén
