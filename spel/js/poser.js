// Kroppsställningarna och kasten. Vinklar i grader: 0 hänger rakt ner, plus är framåt (åt det håll brottaren tittar), 180 rakt upp.
// b = överkroppens lutning, n = huvudet, A = arm närmast oss [axel, armbåge], F = bortre arm, L = ben närmast [höft, knä], M = bortre ben.
// r = hela kroppen vrids, y = lyft över marken i bildpunkter, x = flytt framåt.
const P = (b, n, A, F, L, M, extra = {}) => ({ b, n, A, F, L, M, r: 0, x: 0, y: 0, ...extra });
export const POSE = {
  sta: P(1, 0, [-14, 34], [22, 22], [9, -8], [-9, -4]), sta2: P(3, 2, [-10, 40], [26, 28], [11, -12], [-11, -8]),
  gard: P(9, -4, [4, 112], [58, 74], [27, -30], [-24, -16]), gard2: P(12, -6, [-2, 120], [54, 82], [30, -38], [-24, -22]),
  ga1: P(8, -2, [30, 84], [34, 90], [36, -14], [-30, -26]), ga2: P(6, -2, [14, 100], [48, 80], [8, -6], [4, -50]), ga3: P(8, -2, [-6, 104], [60, 66], [-28, -28], [36, -14]), ga4: P(6, -2, [14, 100], [48, 80], [4, -50], [8, -6]),
  jabb: P(16, -10, [92, 0], [40, 100], [38, -30], [-32, -8], { x: 3 }), kors: P(20, -14, [-20, 116], [94, 0], [26, -26], [-36, -10], { x: 4 }), ladda: P(-16, 12, [-84, 70], [58, 74], [22, -26], [-26, -20], { x: -2 }),
  svinga: P(30, -18, [100, 8], [-34, 40], [44, -34], [-42, -6], { x: 6 }), hota: P(-16, 12, [-122, 62], [76, 50], [32, -34], [-22, -22], { x: -3 }), oppna: P(6, -6, [-142, -26], [140, 26], [30, -34], [-28, -26]),
  grip: P(28, -18, [78, 14], [92, 14], [40, -34], [-38, -10], { x: 5 }), block: P(2, 8, [64, 92], [92, 88], [28, -38], [-24, -30]), aj: P(-20, -18, [-34, 40], [50, 30], [18, -10], [-24, -24], { x: -3 }), ajtungt: P(-32, -24, [-60, 20], [80, 14], [38, -18], [-18, -34], { x: -5 }),
  yr1: P(12, 16, [8, 10], [-6, 14], [16, -22], [-12, -12]), yr2: P(-6, -14, [22, 10], [8, 14], [10, -16], [-18, -16]), ret1: P(-6, -8, [-150, -30], [30, -70], [12, -6], [-14, -4]), ret2: P(-4, -4, [-124, -60], [30, -70], [14, -10], [-14, -6]),
  ligg: P(0, 0, [-116, -30], [70, 40], [14, -16], [-10, -4], { r: -90 }), ligg2: P(0, 6, [-126, -20], [84, 40], [44, -70], [-10, -4], { r: -90 }), spark: P(8, 14, [120, 30], [100, 20], [70, -40], [40, -60], { r: -90 }), kna: P(26, 10, [50, 10], [30, 10], [84, -92], [-4, -84]), hopkrup: P(30, 20, [70, 60], [60, 70], [100, -110], [90, -100]),
  bar: P(-4, 0, [-170, -10], [170, 8], [20, -22], [-22, -16]), barlagt: P(-8, 4, [84, 50], [92, 44], [30, -36], [-28, -26]), lyfter: P(32, -18, [58, 26], [66, 26], [52, -70], [-18, -52]), slanger: P(36, -14, [92, 6], [100, 4], [42, -40], [-38, -12], { x: 3 }), bakat: P(-54, -28, [-172, -8], [170, 8], [24, -56], [-12, -46]), brygga: P(-112, -40, [170, 10], [176, 8], [34, -92], [18, -84]), snurr: P(-16, -6, [92, 6], [98, 4], [30, -28], [-28, -22]), kasta: P(24, -8, [150, 4], [30, 20], [38, -30], [-34, -8], { x: 3 }), sveper: P(30, -26, [60, 40], [-50, 20], [92, -4], [40, -112]), knaer: P(16, 16, [66, 30], [74, 26], [88, -90], [-10, -78]),
  hjalplos: P(-10, 10, [-130, -30], [130, 30], [46, -50], [-26, -30]), rak: P(0, -6, [-160, -10], [150, 20], [16, -14], [-12, -6]), hang: P(22, 22, [70, 30], [100, 20], [36, -60], [-10, -60]), flax: P(-14, 14, [-104, -50], [110, 40], [54, -40], [-46, -30]), boll: P(50, 34, [70, 70], [66, 74], [112, -120], [104, -112]),
  klang1: P(8, -14, [160, 20], [110, 60], [80, -90], [0, -12]), klang2: P(8, -14, [110, 60], [160, 20], [0, -12], [80, -90]), stolt: P(-6, -10, [-112, -96], [112, 96], [14, -14], [-16, -12]), flyg: P(0, -34, [152, 6], [130, 10], [-10, -14], [-24, -20], { r: 78 }), seger1: P(-3, -10, [-158, -18], [158, 18], [10, -8], [-12, -6]), seger2: P(-2, -8, [-138, -40], [138, 40], [20, -26], [-20, -26]), ledsen: P(28, 34, [20, 10], [10, 14], [12, -16], [-10, -10]), pinn: P(18, -24, [104, 10], [80, 40], [-6, -10], [-20, -12], { r: 76 }), entre1: P(-4, -8, [-150, -36], [34, 70], [26, -14], [-22, -20]), entre2: P(-4, -8, [-20, 80], [146, 40], [-22, -20], [26, -14]),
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
  lyft: [[0, 'grip', 'aj', 32, 33, 0], [0.18, 'lyfter', 'hang', 26, 38, -24], [0.36, 'barlagt', 'hjalplos', 14, 64, -84], [0.5, 'barlagt', 'flax', 13, 69, -94], [0.64, 'barlagt', 'hjalplos', 14, 67, -90], [0.76, 'slanger', 'rak', 34, 12, -90], [1, 'gard', 'ligg', 34, 12, -90]],
  press: [[0, 'grip', 'aj', 32, 33, 0], [0.2, 'lyfter', 'hang', 24, 42, -30], [0.4, 'bar', 'rak', 2, 88, -90], [0.54, 'bar', 'flax', 2, 92, -94], [0.68, 'bar', 'flax', 3, 90, -88], [0.78, 'slanger', 'rak', 39, 12, -90], [1, 'gard', 'ligg', 39, 12, -90]],
  plan: [[0, 'grip', 'aj', 32, 33, 0], [0.16, 'lyfter', 'hang', 24, 42, -40], [0.28, 'bar', 'flax', 0, 88, -90], [0.42, 'bar', 'flax', 3, 90, -270], [0.57, 'bar', 'flax', -2, 90, -450], [0.68, 'bar', 'flax', 2, 90, -450], [0.8, 'slanger', 'rak', 34, 12, -450], [1, 'gard', 'ligg', 34, 12, -450]],
  raket: [[0, 'grip', 'aj', 32, 33, 0], [0.18, 'lyfter', 'hang', 28, 36, 0], [0.3, 'bar', 'rak', 22, 74, 0], [0.5, 'stolt', 'flax', 26, 128, -170], [0.68, 'stolt', 'boll', 32, 100, -330], [0.82, 'stolt', 'rak', 36, 12, -450], [1, 'gard', 'ligg', 36, 12, -450]],
  rep: [[0, 'grip', 'aj', 32, 33, 0], [0.14, 'kasta', 'hang', 40, 34, 10], [0.36, 'ladda', 'ga1', 100, 33, 12], [0.44, 'ladda', 'aj', 106, 33, -14], [0.62, 'svinga', 'ga3', 44, 33, 10], [0.68, 'svinga', 'ajtungt', 40, 44, -50], [0.76, 'svinga', 'rak', 43, 12, -90], [1, 'gard', 'ligg', 43, 12, -90]],
  axel: [[0, 'grip', 'aj', 32, 33, 0], [0.22, 'lyfter', 'hang', 20, 44, 50], [0.44, 'bar', 'flax', 2, 88, 100], [0.62, 'slanger', 'rak', 36, 70, 200], [0.78, 'slanger', 'rak', 50, 12, 270], [1, 'gard', 'ligg', 50, 12, 270]],
  sving: [[0, 'grip', 'aj', 32, 33, 0], [0.12, 'lyfter', 'rak', 38, 16, -90], [0.24, 'snurr', 'rak', 50, 42, -90], [0.36, 'bar', 'flax', 0, 100, -180], [0.47, 'snurr', 'rak', -50, 42, -270], [0.6, 'bar', 'flax', 0, 100, -180], [0.7, 'slanger', 'rak', 48, 50, -90], [0.83, 'slanger', 'rak', 61, 12, -90], [1, 'gard', 'ligg', 61, 12, -90]],
  suplex: [[0, 'grip', 'aj', 32, 33, 0], [0.2, 'lyfter', 'hang', 24, 42, 30], [0.4, 'bar', 'rak', 4, 104, 170], [0.52, 'bar', 'rak', 0, 106, 184], [0.62, 'bakat', 'rak', -20, 76, 225], [0.72, 'ligg', 'rak', -34, 12, 270], [1, 'kna', 'ligg', -34, 12, 270]],
  brygga: [[0, 'grip', 'aj', 32, 33, 0], [0.2, 'lyfter', 'hang', 22, 42, 30], [0.45, 'bakat', 'flax', 0, 82, 140], [0.72, 'brygga', 'boll', -34, 18, 230], [0.86, 'brygga', 'boll', -34, 18, 240], [1, 'kna', 'ligg', -34, 12, 270]],
  rull: [[0, 'grip', 'aj', 32, 33, 0], [0.25, 'hopkrup', 'hang', 24, 38, 60], [0.5, 'hopkrup', 'boll', -4, 58, 180], [0.75, 'hopkrup', 'boll', -34, 16, 290], [1, 'gard', 'ligg', -34, 12, 270]],
  svep: [[0, 'grip', 'gard', 32, 33, 0], [0.3, 'sveper', 'aj', 34, 34, 0], [0.45, 'sveper', 'flax', 34, 44, -50], [0.59, 'sveper', 'rak', 34, 12, -90], [1, 'gard', 'ligg', 34, 12, -90]],
  kna: [[0, 'grip', 'aj', 32, 33, 0], [0.24, 'lyfter', 'hang', 20, 46, -50], [0.45, 'bar', 'hjalplos', 4, 88, -90], [0.65, 'knaer', 'flax', 16, 46, -90], [0.8, 'knaer', 'rak', 34, 12, -90], [1, 'gard', 'ligg', 34, 12, -90]],
  flip: [[0, 'grip', 'aj', 32, 33, 0], [0.2, 'jabb', 'hang', 32, 36, 20], [0.45, 'svinga', 'boll', 32, 76, 150], [0.62, 'svinga', 'flax', 34, 56, 230], [0.76, 'svinga', 'rak', 34, 12, 270], [1, 'gard', 'ligg', 34, 12, 270]],
};
export function kastbild(koreo, varv, t) {
  const K = KASTROR[koreo]; let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], q = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), s = b[4] < 14 && a[4] > 30 ? q * q : mjuk(q), hog = varv && a[4] > 60 ? 1 + varv * 0.03 : 1;
  const m = mellan(POSE[a[2]], POSE[b[2]], s); m.r = blandad(a[5], b[5], s); return { a: mellan(POSE[a[1]], POSE[b[1]], s), m, x: blandad(a[3], b[3], s), y: blandad(a[4], b[4], s) * hog };
}
