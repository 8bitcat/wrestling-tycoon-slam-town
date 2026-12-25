// Wrestlingbolaget: kassan, fansen, arenan, gymmet, laget, uppdragen, rivaliteterna och galan. Ingen grafik här.
import * as B from './balans.js';
import { BROTTARE, START, STIL, BARARE, RIVALER, RIVALKAPITEL, REGLER, TITEL } from './brottare.js';
const DYGN = 864e5, slump = (n) => Math.floor(Math.random() * n), kopia = (o) => JSON.parse(JSON.stringify(o));
export const dagNr = (nu = Date.now()) => { const d = new Date(nu); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DYGN); };
export const veckoNr = (nu = Date.now()) => Math.floor((dagNr(nu) + 3) / 7);   // veckan börjar på måndag
export const veckoslut = (nu = Date.now()) => { const d = new Date(nu); d.setHours(24, 0, 0, 0); return d.getTime() + (6 - ((dagNr(nu) + 3) % 7)) * DYGN; };
const NY = () => ({ v: 1, mynt: B.BORJA.mynt, biljett: B.BORJA.biljett, fans: 0, niva: 1, arena: 0, del: Object.fromEntries(B.DELAR.map((k) => [k, 0])), byggen: [], lag: [...START], tran: {}, gym: null, stil: {}, ager: { mask: [], drakt: [], entre: [] }, favorit: 'bjorn', matcher: 0, vinster: 0, rad: 0, basta: 0, kast: 0, slammar: 0, stjarnor: 0, moten: {}, avslojade: [], rival: { i: 0, kap: 0, klara: 0 }, gala: { vecka: 0, poang: 0, tagen: false, titlar: 0 }, boss: { vecka: 0, skada: 0, tagen: false }, gava: { dag: 0, nr: 0, svit: 0 }, uppdrag: { dag: 0, lista: [], bonus: false }, kop: { kavaj: false, legender: false, debut: false, svit: false }, kvitton: [], hoppat: false, erbjud: { start: 0 }, pass: 0, sedd: Date.now(), start: Date.now(), nytt: [], klart: 0 });

export class Bolag {
  constructor(sparad, sag = () => {}) { const n = NY(); this.S = sparad ? { ...n, ...sparad, del: { ...n.del, ...sparad.del }, ager: { ...n.ager, ...sparad.ager }, kop: { ...n.kop, ...sparad.kop } } : n; this.sag = sag; this.nyDag(); }
  nollstall() { this.S = NY(); this.nyDag(); }
  spara() { this.S.sedd = Date.now(); return kopia(this.S); }
  // ---------- kassan ----------
  get koptNivaer() { return B.DELAR.reduce((a, k) => a + this.S.del[k], 0); }
  get kassan() { const S = this.S; return B.KASSA * B.PER_NIVA ** this.koptNivaer * B.PER_ARENA ** S.arena * (S.kop.kavaj ? B.KAVAJ : 1); }
  matchkassa(r, typ = 'vanlig') { return Math.round(this.kassan * (r.vinst ? B.VINST : B.FORLUST) * B.SHOW[r.stjarnor] * (B.LANGD[typ] || 1)); }
  kastmynt(n) { return Math.round(n * B.KASTMYNT * this.kassan / B.KASSA); }
  farMynt(n, vad) { n = Math.round(n); this.S.mynt += n; this.sag('mynt', { n, vad }); return n; }
  farBiljett(n, vad) { this.S.biljett += n; this.sag('biljett', { n, vad }); return n; }
  dra(n) { if (this.S.biljett < n) return false; this.S.biljett -= n; this.sag('biljettUt', { n }); return true; }
  // ---------- fansen och nivåerna ----------
  farFans(n) { const S = this.S; S.fans += n; const nya = []; while (S.niva < B.SISTANIVA && S.fans >= B.fanskrav(S.niva + 1)) { S.niva++; nya.push(S.niva); this.farBiljett(B.BILJETT.niva, 'niva'); for (const v of B.NYTT[S.niva] || []) { if (v.startsWith('brottare:')) { if (!this.farBrottare(v.slice(9))) this.farBiljett(B.BILJETT.dubblett, 'niva'); } else S.nytt.push(v); if (v === 'titel') this.farBrottare(TITEL); this.sag('nytt', { vad: v, niva: S.niva }); } this.sag('niva', { n: S.niva }); } return nya; }
  farBrottare(id) { if (this.S.lag.includes(id)) return false; this.S.lag.push(id); this.S.nytt.push('brottare:' + id); return true; }
  oppet(vad) { return this.S.niva >= B.nivaFor(vad); }
  nastaNiva() { const S = this.S, n = Math.min(S.niva + 1, B.SISTANIVA); return { n, har: S.fans, fran: B.fanskrav(S.niva), krav: B.fanskrav(n), vad: B.NYTT[n] || [], sista: S.niva >= B.SISTANIVA }; }
  fansFor(r) { return Math.round((r.vinst ? B.FANS.vinst : B.FANS.forlust) * (1 + B.FANS.show * (r.stjarnor - 2))); }
  // ---------- arenan ----------
  pris(k) { return B.delpris(k, this.S.del[k]); }
  bygger(k) { return this.S.byggen.find((b) => b.k === k); }
  lage(k) { return this.S.del[k] >= B.MAXNIVA ? 'full' : this.bygger(k) ? 'bygger' : 'kop'; }
  bygg(k) { const S = this.S, p = this.pris(k); if (this.lage(k) !== 'kop' || S.mynt < p) return null; S.mynt -= p; const n = S.del[k] + 1, tid = B.byggtid(k, n); this.framsteg('bygg', 1); if (tid) { S.byggen.push({ k, slut: Date.now() + tid * 1000, tid }); this.sag('bygger', { k, n, tid, p }); } else { S.del[k] = n; this.sag('byggd', { k, n, p }); } return { k, n, tid, p }; }
  nastaArena() { return B.ARENOR[this.S.arena + 1] || null; }
  kanFlytta() { const a = this.nastaArena(); return !!a && this.S.niva >= a.niva; }
  flytta() { const a = this.nastaArena(); if (!this.kanFlytta() || this.S.mynt < a.pris) return null; this.S.mynt -= a.pris; this.S.arena++; this.sag('arena', { k: a.k, p: a.pris }); return a; }
  // det billigaste att köpa härnäst och hur många matcher det är dit
  nastaKop() { const a = this.nastaArena(), l = B.DELAR.filter((k) => this.lage(k) === 'kop').map((k) => ({ k, p: this.pris(k) })); if (a && this.kanFlytta()) l.push({ k: 'arena', p: a.pris }); l.sort((x, y) => x.p - y.p); const q = l[0]; return q ? { ...q, matcher: Math.max(0, Math.ceil((q.p - this.S.mynt) / (this.kassan * 0.95))) } : null; }
  // ---------- gymmet ----------
  tranad(id) { return this.S.tran[id] || [0, 0, 0]; }
  trana(id, gren) { const S = this.S; if (S.gym || !S.lag.includes(id)) return null; const n = this.tranad(id)[gren]; if (n >= B.TRANSTEG) return null; S.gym = { id, gren, slut: Date.now() + B.TRANTID[n] * 1000, tid: B.TRANTID[n] }; this.sag('tranar', S.gym); return S.gym; }
  fri(id) { return this.S.gym?.id !== id; }
  // ---------- tiden ----------
  tick(nu = Date.now()) { const S = this.S; for (const b of S.byggen.filter((q) => nu >= q.slut)) { S.byggen.splice(S.byggen.indexOf(b), 1); S.del[b.k]++; this.sag('byggd', { k: b.k, n: S.del[b.k], p: 0, vantat: true }); } if (S.gym && nu >= S.gym.slut) { const g = S.gym, t = [...this.tranad(g.id)]; t[g.gren]++; S.tran[g.id] = t; S.gym = null; this.sag('tranad', { ...g, n: t[g.gren] }); } this.nyDag(nu); }
  hoppPris(b) { if (!this.S.hoppat) return 0; const kvar = (b.slut - Date.now()) / 1000; return b.tid <= 60 ? 0 : B.hoppris(kvar); }
  hoppa(b) { const p = this.hoppPris(b); if (p && !this.dra(p)) return false; if (b.tid > 60) this.S.hoppat = true; b.slut = Date.now(); this.sag('hoppade', { p }); this.tick(); return true; }
  borta(nu = Date.now()) { const S = this.S, sek = Math.min(B.BORTA.tak, Math.max(0, (nu - S.sedd) / 1000)); this.S.pass++; const n = S.matcher > 0 && sek > 300 ? Math.round(this.kassan * B.BORTA.matcher * sek / 86400) : 0; if (n > 0) { S.mynt += n; this.sag('borta', { n, sek }); } this.tick(nu); return { n, sek }; }
  // ---------- dagen ----------
  nyDag(nu = Date.now()) { const S = this.S, d = dagNr(nu); if (S.uppdrag.dag === d) return; if (d < S.uppdrag.dag) return; S.uppdrag = { dag: d, bonus: false, lista: this.dragUppdrag() }; const v = veckoNr(nu); if (S.gala.vecka !== v) S.gala = { vecka: v, poang: 0, tagen: false, titlar: S.gala.titlar }; if (S.boss.vecka !== v) S.boss = { vecka: v, skada: 0, tagen: false }; }
  dragUppdrag() { const kan = Object.keys(B.UPPDRAG).filter((k) => (k !== 'block' || this.oppet('blockera'))), l = []; while (l.length < 3) { const k = kan.splice(slump(kan.length), 1)[0]; l.push({ k, n: 0, mal: B.UPPDRAG[k], tagen: false }); } return l; }
  framsteg(k, n) { for (const u of this.S.uppdrag.lista) if (u.k === k && u.n < u.mal) { u.n = Math.min(u.mal, u.n + n); if (u.n >= u.mal && this.oppet('uppdrag')) this.sag('uppdragklart', u); } }
  taUppdrag(i) { const U = this.S.uppdrag, u = U.lista[i]; if (!u || u.tagen || u.n < u.mal || !this.oppet('uppdrag')) return null; u.tagen = true; const m = this.farMynt(this.kassan * B.UPPDRAGMYNT, 'uppdrag'), b = this.farBiljett(B.BILJETT.uppdrag + (U.lista.every((q) => q.tagen) ? B.BILJETT.allaUppdrag : 0), 'uppdrag'); return { m, b }; }
  gavaKlar(nu = Date.now()) { return this.S.matcher > 0 && dagNr(nu) > this.S.gava.dag; }
  taGava(nu = Date.now()) { if (!this.gavaKlar(nu)) return null; const G = this.S.gava, d = dagNr(nu), missat = G.dag ? d - G.dag - 1 : 0, g = B.GAVA[G.nr % 7]; G.svit = Math.max(1, G.svit + 1 - missat); G.dag = d; G.nr++; const ut = { ...g }; if (g.m) ut.m = this.farMynt(this.kassan * g.m * (1 + Math.min(B.SVIT.tak, B.SVIT.per * (G.svit - 1))), 'gava'); else this.farBiljett(g.b, 'gava'); return ut; }
  // ---------- kvällens match ----------
  // affischen: vilka möten som går att välja just nu
  affischer(nu = Date.now()) {
    const S = this.S, ut = [], alla = Object.keys(BROTTARE).filter((k) => k !== S.favorit && !(S.matcher < 15 && S.lag.includes(k))), fro = (n) => alla[(S.matcher * 7 + n * 11 + S.niva) % alla.length], mot = S.matcher === 0 ? 'ugo' : fro(1);
    ut.push({ typ: 'vanlig', mot: [mot] }); if (this.oppet('rival') && S.rival.i < RIVALER.length) { const r = RIVALER[S.rival.i] === S.favorit ? 'ugo' : RIVALER[S.rival.i], sist = S.rival.kap === RIVALKAPITEL - 1; if (!sist || this.oppet('final')) ut.push({ typ: sist ? 'final' : 'vanlig', rival: true, kap: S.rival.kap, mot: [r] }); }
    if (this.oppet('gala')) ut.push({ typ: 'gala', regel: this.galaregel(nu), mot: [fro(5)] }); if (this.oppet('tag') && S.lag.length > 1) ut.push({ typ: 'tag', mot: [fro(2), fro(3) === fro(2) ? fro(4) : fro(3)] }); if (this.oppet('stege')) ut.push({ typ: 'stege', mot: [fro(6)] }); if (this.oppet('kaos')) ut.push({ typ: 'kaos', mot: [...new Set([fro(7), fro(8), fro(9), fro(10)])].slice(0, 3) }); if (this.oppet('boss')) ut.push({ typ: 'boss', mot: [this.vecksboss(nu)] }); return ut;
  }
  galaregel(nu = Date.now()) { return REGLER[veckoNr(nu) % REGLER.length]; }
  vecksboss(nu = Date.now()) { return ['tusk', 'brick', 'olaf', 'moss', 'marble', 'anchor'][veckoNr(nu) % 6]; }
  kampe(id) { return { id, tran: this.tranad(id), ...(this.S.stil[id] || {}) }; }
  // svarar med allt som matchen gav, så att resultatrutan kan visa det
  matchklar(r, { typ, mot, rival = false }) {
    const S = this.S, ut = { kassa: this.matchkassa(r, typ), kast: 0, fans: this.fansFor(r), nivaer: [], rad: 0 }; if (!S.matcher) ut.kassa = Math.max(0, B.FORSTA - this.kastmynt(r.mynt)); S.matcher++; if (r.vinst) { S.vinster++; S.rad++; S.basta = Math.max(S.basta, S.rad); } else S.rad = 0; ut.rad = S.rad; S.kast += r.kast; S.slammar += r.slammar; S.stjarnor = Math.max(S.stjarnor, r.stjarnor);
    this.farMynt(ut.kassa, 'match'); for (const [k, n] of [['matcher', 1], ['kast', r.kast], ['block', r.block], ['onskan', r.onskade], ['slam', r.slammar], ['vinster', r.vinst ? 1 : 0]]) this.framsteg(k, n);
    if (r.vinst) for (const m of mot) { S.moten[m] = (S.moten[m] || 0) + 1; const h = BROTTARE[m].mask; if (h && this.oppet('masker') && S.moten[m] >= 3 && !S.avslojade.includes(m)) { S.avslojade.push(m); S.ager.mask.push(h); this.farBiljett(B.BILJETT.mask, 'mask'); ut.avslojad = m; break; } }
    if (rival && r.vinst) { S.rival.kap++; ut.kapitel = S.rival.kap; if (S.rival.kap >= RIVALKAPITEL) { ut.rivalslut = RIVALER[S.rival.i]; S.rival = { i: S.rival.i + 1, kap: 0, klara: S.rival.klara + 1 }; ut.biljett = this.farBiljett(B.BILJETT.rival, 'rival'); } }
    if (typ === 'gala') { const p = 40 + r.stjarnor * 12 + (r.vinst ? 40 : 0) + r.onskade * 4; ut.galapoang = p; ut.galabast = p > S.gala.poang; S.gala.poang = Math.max(S.gala.poang, p); if (r.vinst && !S.gala.tagen) { S.gala.tagen = true; S.gala.titlar++; ut.titel = true; ut.biljett = this.farBiljett(B.BILJETT.gala, 'gala'); } }
    if (typ === 'boss') { S.boss.skada += r.skada; ut.boss = S.boss.skada; if (r.vinst && !S.boss.tagen) { S.boss.tagen = true; ut.biljett = this.farBiljett(B.BILJETT.boss, 'boss'); } }
    ut.nivaer = this.farFans(ut.fans); this.sag('matchklar', ut); return ut;
  }
  // ---------- omklädningsrummet ----------
  ager(sort, k) { const p = STIL[sort][k]; return p === 0 || (p === 'kop' ? this.S.kop.legender : this.S.ager[sort].includes(k)); }
  kopStil(sort, k) { const p = STIL[sort][k]; if (typeof p !== 'number' || this.ager(sort, k) || !this.dra(p)) return false; this.S.ager[sort].push(k); this.sag('stil', { sort, k, p }); return true; }
  kla(id, sort, k) { if (!this.ager(sort, k)) return false; (this.S.stil[id] ||= {})[sort] = k; return true; }
  // ---------- köpen ----------
  levererat(k) { const g = B.KOP[k], K = this.S.kop; if (!g) return null; if (k !== 'bunt' && k !== 'lada' && K[k]) return null; if (k in K) K[k] = true; if (g.biljett) this.farBiljett(g.biljett, 'kop'); if (g.kassa) K.kavaj = true; if (g.stil) K.legender = true; if (g.brottare) { this.farBrottare(g.brottare); if (!this.S.ager.mask.includes('blixt')) this.S.ager.mask.push('blixt'); } this.sag('kopt', { k }); return g; }
  // debutpaketet: en gång, efter en vinst från tredje passet, i 72 timmar och sedan aldrig mer
  erbjudandet(nu = Date.now()) { const S = this.S; if (S.kop.debut || !S.erbjud.start || nu > S.erbjud.start + B.ERBJUD.timmar * 36e5) return null; return { k: 'debut', slut: S.erbjud.start + B.ERBJUD.timmar * 36e5 }; }
  startaErbjudande(vann, nu = Date.now()) { const S = this.S; if (!vann || S.erbjud.start || S.kop.debut || S.pass < B.ERBJUD.pass) return false; S.erbjud.start = nu; return true; }
  get allt() { const S = this.S; return S.niva >= B.SISTANIVA && S.arena >= B.ARENOR.length - 1 && B.DELAR.every((k) => S.del[k] >= B.MAXNIVA); }
}
