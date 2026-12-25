// Kroppsställningarna och kasten. Vinklar i grader: 0 hänger rakt ner, plus är framåt (åt det håll brottaren tittar), 180 rakt upp.
// b = överkroppens lutning, n = huvudet, A = arm närmast oss [axel, armbåge], F = bortre arm, L = ben närmast [höft, knä], M = bortre ben.
// r = hela kroppen vrids, y = lyft över marken i bildpunkter, x = flytt framåt.
const P = (b, n, A, F, L, M, extra = {}) => ({ b, n, A, F, L, M, r: 0, x: 0, y: 0, ...extra });
export const POSE = {
  sta: P(2, 0, [18, 22], [-8, 20], [10, -8], [-10, -4]), sta2: P(4, 2, [22, 28], [-4, 26], [12, -12], [-12, -8]),
  gard: P(10, -4, [48, 78], [70, 62], [26, -30], [-20, -18]), gard2: P(13, -6, [44, 86], [66, 70], [28, -36], [-20, -24]),
  ga1: P(9, -2, [58, 62], [38, 80], [34, -14], [-28, -26]), ga2: P(7, -2, [50, 74], [52, 70], [6, -6], [4, -46]), ga3: P(9, -2, [38, 80], [58, 62], [-28, -26], [34, -14]), ga4: P(7, -2, [52, 70], [50, 74], [4, -46], [6, -6]),
  jabb: P(20, -10, [92, 0], [36, 96], [36, -30], [-30, -8], { x: 3 }), kors: P(26, -14, [30, 100], [94, 0], [24, -26], [-34, -10], { x: 4 }), ladda: P(-14, 10, [-70, 60], [60, 70], [22, -26], [-22, -20], { x: -2 }),
  svinga: P(34, -18, [104, 14], [-30, 40], [42, -34], [-40, -6], { x: 6 }), hota: P(-16, 12, [-108, 74], [80, 40], [30, -34], [-18, -22], { x: -3 }), oppna: P(8, -6, [116, 34], [140, 26], [28, -34], [-24, -26], { y: 0 }),
  grip: P(30, -20, [86, 16], [98, 10], [38, -34], [-36, -10], { x: 5 }), block: P(4, 8, [100, 100], [112, 88], [26, -38], [-22, -30]), aj: P(-22, -18, [20, 40], [-40, 20], [16, -10], [-22, -24], { x: -3 }), ajtungt: P(-34, -26, [50, 20], [70, 14], [36, -18], [-14, -34], { x: -5 }),
  yr1: P(12, 16, [8, 10], [-6, 14], [16, -22], [-12, -12]), yr2: P(-6, -14, [22, 10], [8, 14], [10, -16], [-18, -16]), ret1: P(-6, -8, [164, 20], [24, -70], [10, -6], [-12, -4]), ret2: P(-4, -4, [140, 50], [24, -70], [12, -10], [-12, -6]),
  ligg: P(0, 0, [140, 10], [-130, -14], [8, -10], [-10, -4], { r: -90 }), ligg2: P(0, 6, [150, 10], [-120, -14], [34, -52], [-10, -4], { r: -90 }), spark: P(8, 14, [120, 30], [100, 20], [70, -40], [40, -60], { r: -90 }), kna: P(26, 10, [50, 10], [30, 10], [84, -92], [-4, -84]), hopkrup: P(30, 20, [70, 60], [60, 70], [100, -110], [90, -100]),
  bar: P(-6, 0, [168, 6], [174, 4], [18, -22], [-18, -16]), barlagt: P(8, -10, [92, 40], [100, 34], [28, -36], [-24, -26]), lyfter: P(34, -20, [64, 34], [72, 30], [50, -70], [-14, -52]), slanger: P(38, -16, [98, 6], [106, 4], [40, -40], [-34, -12], { x: 3 }), bakat: P(-58, -30, [164, 10], [170, 8], [22, -56], [-8, -46]), brygga: P(-112, -40, [170, 10], [176, 8], [34, -92], [18, -84]), snurr: P(-16, -6, [92, 6], [98, 4], [30, -28], [-28, -22]), kasta: P(24, -8, [150, 4], [30, 20], [38, -30], [-34, -8], { x: 3 }), sveper: P(30, -26, [60, 40], [-50, 20], [92, -4], [40, -112]), knaer: P(16, 16, [66, 30], [74, 26], [88, -90], [-10, -78]),
  hjalplos: P(-14, 10, [130, 20], [160, 10], [26, -30], [-6, -36]), rak: P(0, -6, [150, 10], [170, 6], [6, -8], [-8, -6]), hang: P(18, 22, [100, 20], [80, 30], [40, -50], [20, -56]), flax: P(-10, 16, [120, 30], [-110, -20], [40, -40], [-34, -30]), boll: P(50, 34, [70, 70], [66, 74], [112, -120], [104, -112]),
  klang1: P(8, -14, [160, 20], [110, 60], [80, -90], [0, -12]), klang2: P(8, -14, [110, 60], [160, 20], [0, -12], [80, -90]), stolt: P(-6, -14, [162, -12], [-162, 12], [12, -14], [-14, -12]), flyg: P(0, -34, [152, 6], [130, 10], [-10, -14], [-24, -20], { r: 78 }), seger1: P(-4, -14, [168, 8], [-168, -8], [10, -8], [-10, -6]), seger2: P(-2, -10, [156, 24], [-156, -24], [18, -26], [-18, -26]), ledsen: P(28, 34, [20, 10], [10, 14], [12, -16], [-10, -10]), pinn: P(18, -24, [104, 10], [80, 40], [-6, -10], [-20, -12], { r: 76 }), entre1: P(-4, -8, [150, 40], [30, 60], [24, -14], [-20, -20]), entre2: P(-4, -8, [30, 60], [150, 40], [-20, -20], [24, -14]),
};
const blandad = (a, b, t) => a + (b - a) * t;
export function mellan(p, q, t) { const l = (k) => [blandad(p[k][0], q[k][0], t), blandad(p[k][1], q[k][1], t)]; return { b: blandad(p.b, q.b, t), n: blandad(p.n, q.n, t), A: l('A'), F: l('F'), L: l('L'), M: l('M'), r: blandad(p.r, q.r, t), x: blandad(p.x, q.x, t), y: blandad(p.y, q.y, t) }; }
const mjuk = (t) => t * t * (3 - 2 * t);
// en följd av [tid 0–1, ställning, lyft]
export function spela(folj, t) { let i = 0; while (i < folj.length - 2 && t > folj[i + 1][0]) i++; const [a, p, u = 0] = folj[i], [b, q, v = 0] = folj[i + 1], s = mjuk(Math.max(0, Math.min(1, (t - a) / (b - a || 1)))), ut = mellan(POSE[p], POSE[q], s); ut.y += blandad(u, v, s); return ut; }
export const slinga = (lista, t, takt) => { const f = (t * takt) % lista.length, i = Math.floor(f); return mellan(POSE[lista[i]], POSE[lista[(i + 1) % lista.length]], f - i); };

// Kasten: [tid 0–1 av kastet, kastarens ställning, offrets ställning, offrets höft x framåt, höft y uppåt, offrets vridning, kastarens lyft].
// Vid dunsen (se KOREO i match.js) ligger offret på mattan. Offret är vänt mot kastaren.
export const KASTROR = {
  lyft: [[0, 'grip', 'aj', 17, 14, 0], [0.2, 'lyfter', 'hang', 11, 17, -30], [0.48, 'barlagt', 'hjalplos', 8, 28, -96], [0.62, 'barlagt', 'hjalplos', 9, 30, -100], [0.76, 'slanger', 'rak', 16, 4, -90], [1, 'gard', 'ligg', 16, 4, -90]],
  press: [[0, 'grip', 'aj', 17, 14, 0], [0.2, 'lyfter', 'hang', 10, 18, -40], [0.42, 'bar', 'rak', 0, 46, -90], [0.66, 'bar', 'flax', 0, 48, -90], [0.78, 'slanger', 'rak', 21, 4, -90], [1, 'gard', 'ligg', 21, 4, -90]],
  plan: [[0, 'grip', 'aj', 17, 14, 0], [0.16, 'lyfter', 'hang', 8, 22, -60], [0.26, 'bar', 'flax', -2, 40, -90], [0.42, 'bar', 'flax', 2, 41, -270], [0.58, 'bar', 'flax', -2, 41, -450], [0.68, 'bar', 'flax', 0, 40, -450], [0.8, 'slanger', 'rak', 16, 4, -450], [1, 'gard', 'ligg', 16, 4, -450]],
  raket: [[0, 'grip', 'aj', 17, 14, 0], [0.18, 'lyfter', 'hang', 12, 14, 0], [0.32, 'bar', 'rak', 12, 40, 0], [0.52, 'stolt', 'flax', 14, 74, -160], [0.68, 'stolt', 'boll', 16, 60, -330], [0.82, 'stolt', 'rak', 17, 4, -450], [1, 'gard', 'ligg', 17, 4, -450]],
  rep: [[0, 'grip', 'aj', 17, 14, 0], [0.14, 'kasta', 'hang', 20, 14, 10], [0.36, 'ladda', 'ga1', 62, 14, 12], [0.44, 'ladda', 'aj', 66, 14, -14], [0.62, 'svinga', 'ga3', 18, 14, 10], [0.68, 'svinga', 'ajtungt', 18, 18, -50], [0.76, 'svinga', 'rak', 24, 4, -90], [1, 'gard', 'ligg', 24, 4, -90]],
  axel: [[0, 'grip', 'aj', 17, 14, 0], [0.22, 'lyfter', 'hang', 8, 22, 40], [0.45, 'bar', 'flax', 2, 38, 120], [0.62, 'slanger', 'rak', 20, 28, 200], [0.78, 'slanger', 'rak', 31, 4, 270], [1, 'gard', 'ligg', 31, 4, 270]],
  sving: [[0, 'grip', 'aj', 17, 14, 0], [0.12, 'lyfter', 'rak', 18, 5, -90], [0.24, 'snurr', 'rak', 22, 14, -90], [0.36, 'snurr', 'flax', -22, 16, -90], [0.48, 'snurr', 'rak', 22, 17, -90], [0.6, 'snurr', 'flax', -22, 18, -90], [0.7, 'slanger', 'rak', 26, 22, -90], [0.83, 'slanger', 'rak', 42, 4, -90], [1, 'gard', 'ligg', 42, 4, -90]],
  suplex: [[0, 'grip', 'aj', 17, 14, 0], [0.2, 'lyfter', 'hang', 11, 16, 10], [0.42, 'bar', 'rak', 6, 34, 120], [0.56, 'bakat', 'rak', -6, 34, 190], [0.72, 'ligg', 'rak', -16, 4, 270], [1, 'kna', 'ligg', -16, 4, 270]],
  brygga: [[0, 'grip', 'aj', 17, 14, 0], [0.2, 'lyfter', 'hang', 10, 16, 20], [0.45, 'bakat', 'flax', 2, 32, 110], [0.72, 'brygga', 'boll', -16, 6, 230], [0.86, 'brygga', 'boll', -16, 6, 240], [1, 'kna', 'ligg', -16, 4, 270]],
  rull: [[0, 'grip', 'aj', 17, 14, 0], [0.25, 'hopkrup', 'hang', 10, 16, 60], [0.5, 'hopkrup', 'boll', -4, 20, 160], [0.75, 'hopkrup', 'boll', -16, 5, 270], [1, 'gard', 'ligg', -16, 4, 270]],
  svep: [[0, 'grip', 'gard', 17, 14, 0], [0.3, 'sveper', 'aj', 16, 14, 0], [0.45, 'sveper', 'flax', 16, 15, -50], [0.59, 'sveper', 'rak', 16, 4, -90], [1, 'gard', 'ligg', 16, 4, -90]],
  kna: [[0, 'grip', 'aj', 17, 14, 0], [0.24, 'lyfter', 'hang', 9, 24, -60], [0.45, 'bar', 'hjalplos', 6, 36, -90], [0.65, 'knaer', 'flax', 9, 13, -90], [0.8, 'knaer', 'rak', 16, 4, -90], [1, 'gard', 'ligg', 16, 4, -90]],
  flip: [[0, 'grip', 'aj', 17, 14, 0], [0.2, 'jabb', 'hang', 14, 14, 20], [0.45, 'svinga', 'boll', 14, 30, 150], [0.62, 'svinga', 'flax', 15, 24, 230], [0.76, 'svinga', 'rak', 16, 4, 270], [1, 'gard', 'ligg', 16, 4, 270]],
};
export function kastbild(koreo, varv, t) {
  const K = KASTROR[koreo]; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], q = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), s = b[4] < 8 && a[4] > 14 ? q * q : mjuk(q), hog = varv && a[4] > 24 ? 1 + varv * 0.05 : 1;
  const m = mellan(POSE[a[2]], POSE[b[2]], s); m.r = blandad(a[5], b[5], s); return { a: mellan(POSE[a[1]], POSE[b[1]], s), m, x: blandad(a[3], b[3], s), y: blandad(a[4], b[4], s) * hog };
}
