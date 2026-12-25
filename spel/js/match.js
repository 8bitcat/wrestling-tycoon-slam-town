// Matchmotorn. Känner inte till skärmen: scen.js ritar det som står i kämparna, och balansagenten kör den i Node.
// Slag bryter grepp, grepp går förbi block, block stoppar slag. Publiken tröttnar på det den nyss sett.
import { MATCH as M, KASTMYNT_TAK } from './balans.js';
import { BROTTARE, KAST, kastFor } from './brottare.js';

export const H = 1 / 60, NARA = 15, KANT = 35;
const slump = () => Math.random(), mellan = (a, b) => a + slump() * (b - a), klamp = (v, a, b) => (v < a ? a : v > b ? b : v);
// hur lång tid varje kast tar, och när det dunsar i mattan
export const KOREO = { lyft: [1.25, 0.95], press: [1.6, 1.25], plan: [1.75, 1.4], raket: [1.35, 1.1], rep: [1.5, 1.12], axel: [1.05, 0.8], sving: [1.7, 1.4], suplex: [1.2, 0.86], brygga: [1.25, 0.9], rull: [1.1, 0.82], svep: [0.85, 0.5], kna: [1.1, 0.72], flip: [1.05, 0.8] };
const LEDIG = new Set(['fri', 'block', 'vind']);

class Kampe {
  constructor(o) { Object.assign(this, { id: 'bjorn', lag: 0, x: 0, y: 0, vand: 1, styrd: false, kraft: 1, fart: 1, show: 1, svar: 0.3, skada: 1, vind: 0.7, maxliv: M.liv }, o); this.liv = this.maxliv; this.lage = 'fri'; this.t = 0; this.tid = 0; this.tank = mellan(1.2, 2); this.kombo = 0; this.komboT = 0; this.kyla = 0; this.fallningar = 0; this.inne = true; this.typ = ''; }
  byt(l, tid = 0, typ = '') { this.lage = l; this.t = 0; this.tid = tid; this.typ = typ; }
}

export class Match {
  // typ: vanlig, tag, stege, kaos, gala, boss, final. regel: veckans galaregel. sag(typ, data) får allt som händer
  constructor({ typ = 'vanlig', regel = '', lag, mot, svarighet, guide = false, blockera = true, rephopp = false, publik = 0, sag = () => {} }) {
    Object.assign(this, { typ, regel, guide, blockera, rephopp, sag, tid: 0, rest: 0, publik, onskan: null, onskT: guide ? 1e9 : 9, sett: [], show: 0, mynt: 0, onskade: 0, slammar: 0, kast: 0, block: 0, klar: null, fall: null, stege: 0, stegeMot: 0, paus: 0, skada: 0 });
    const s = svarighet, tung = regel === 'tung' ? 1.3 : 1, snabb = regel === 'snabb' ? 1.25 : 1, gora = (b, lg, styrd, i) => { const st = BROTTARE[b.id].stat, eg = b.tran || [0, 0, 0], ai = !styrd && lg === 1, k = (n) => (0.8 + st[n] * 0.05) * (1 + eg[n] * 0.04); return new Kampe({ id: b.id, stil: b, lag: lg, styrd, x: lg ? 13 + i * 6 : -13 - i * 6, vand: lg ? -1 : 1, kraft: k(0) * tung, fart: k(1) * snabb, show: k(2), svar: ai ? s.svar : 0.5, vind: (ai ? s.vind : 0.6) / snabb, skada: ai ? s.skada : 1, takt: ai ? s.takt : 1, maxliv: Math.round(M.liv * (ai ? s.liv * (typ === 'boss' ? 1.9 : typ === 'final' ? 1.35 : typ === 'kaos' ? 0.7 : typ === 'tag' ? 0.72 : regel === 'jatte' ? 1.4 : 1) : typ === 'final' ? 1.35 : typ === 'kaos' ? 1.3 : typ === 'tag' || typ === 'boss' ? 0.8 : 1)) }); };
    this.F = [...lag.map((b, i) => gora(b, 0, i === 0, i)), ...mot.map((b, i) => gora(b, typ === 'kaos' ? i + 1 : 1, false, i))]; this.jag = this.F[0]; if (typ === 'kaos') this.F.forEach((f, i) => { f.x = [-27, -9, 10, 27][i]; f.svar = i ? s.svar * 0.8 : 0.5; f.vand = f.x < 0 ? 1 : -1; if (i) { f.skada = s.skada * 0.8; f.vind = s.vind; f.maxliv = f.liv = Math.round(M.liv * s.liv * 0.7); } });
    if (typ === 'tag' || typ === 'boss') for (const l of [0, 1]) this.F.filter((f) => f.lag === l).forEach((f, i) => { f.inne = i === 0; if (i) f.x = l ? KANT + 6 : -KANT - 6; });
    if (guide) { const m = this.F[1]; m.liv = m.maxliv = 88; m.svar = 0; m.tank = 1e9; m.skada = 0.3; }
    this.valjMal();
  }
  // ---------- hjälp ----------
  inne(l) { return this.F.filter((f) => f.inne && f.lage !== 'ute' && (l == null || f.lag === l)); }
  valjMal() { for (const f of this.F) { if (!f.inne) { f.mal = null; continue; } const m = this.F.filter((q) => q.inne && q.lag !== f.lag && q.lage !== 'ute'); if (f.mal && m.includes(f.mal) && f.lage !== 'fri') continue; f.mal = m.sort((a, b) => Math.abs(a.x - f.x) - Math.abs(b.x - f.x))[0] || null; } }
  get mot() { return this.jag.mal; }
  jubel(n, vad, vem) {
    const gang = this.sett.filter((q) => q === vad).length, nytt = [1, 0.55, 0.3, 0.15][Math.min(3, gang)]; this.sett.push(vad); if (this.sett.length > 4) this.sett.shift();
    if (vem === this.jag) { const v = n * nytt * vem.show * (this.regel === 'dubbelpublik' ? 2 : 1); this.publik = klamp(this.publik + v, 0, M.publik); this.show += v; if (nytt >= 0.55) this.kastaMynt(n > 9 ? 1 : 0.5); this.sag('jubel', { n: v, trott: nytt < 0.5 }); } else this.publik = Math.max(0, this.publik - n * 0.12);
  }
  kastaMynt(n) { const k = Math.min(n, KASTMYNT_TAK - this.mynt); if (k > 0) { this.mynt += k; this.sag('mynt', { n: k, x: this.jag.x }); } }
  onskat(vad) { const o = this.onskan; if (!o || o.vad !== vad) return; this.onskan = null; this.onskT = mellan(9, 14); this.onskade++; this.show += 16; this.publik = klamp(this.publik + 22, 0, M.publik); this.kastaMynt(2); this.sag('onskat', { vad }); }
  traffa(f, n, fran) { const d = n * (fran ? fran.kraft * fran.skada : 1); f.liv = Math.max(0, f.liv - d); if (f.lag === 1 || this.typ === 'kaos') if (fran === this.jag || fran?.lag === 0) this.skada += d; return d; }
  // ---------- spelarens tryck ----------
  tryck() {
    const j = this.jag; if (this.klar || this.paus > 0) return ''; if (this.fall) return this.fallTryck(); if (j.lage === 'slamsikt') return this.slamTryck(); if (j.lage === 'klattrar') { j.steg = (j.steg || 0) + 1; this.stege = Math.min(1, this.stege + 0.05 * j.fart); this.sag('steg', { v: this.stege }); if (this.stege >= 1) this.avgor(0, 'stege'); return 'steg'; }
    const m = this.mot; if (!m) return ''; if (m.lage === 'nere' && Math.abs(m.x - j.x) < NARA + 8 && j.lage === 'fri' && this.kanFalla(m)) { this.borjaFall(j, m); return 'pin'; }
    if (j.lage === 'fri' || (j.lage === 'slag' && j.t > j.tid * 0.6 && j.kombo < 3)) return this.slag(j); return '';
  }
  kanFalla(m) { return this.typ !== 'stege' && m.liv <= m.maxliv * M.pinGrans; }
  svep(dir) {
    const j = this.jag, m = this.mot; if (this.klar || this.fall || this.paus > 0 || !m || ['upp', 'kastas', 'in'].includes(m.lage) || (m.lage !== 'nere' && Math.abs(m.x - j.x) > NARA + 6) || !(j.lage === 'fri' || (j.lage === 'slag' && j.t > j.tid * 0.5)) || j.kyla > 0) return '';
    if (m.lage === 'nere') { if (dir === 'upp' && this.rephopp) { j.byt('rephopp', 1.05); j.fran = j.x; this.sag('rephopp', {}); return 'rephopp'; } return ''; }
    j.vill = dir; j.byt('grip', 0.2 / j.fart); return 'kast';
  }
  hall(pa) { const j = this.jag; if (!this.blockera || this.klar || this.fall) return; if (pa && (j.lage === 'fri' || (j.lage === 'slag' && j.t > j.tid * 0.6))) j.byt('block'); else if (!pa && j.lage === 'block') j.byt('fri'); }
  slam() { const j = this.jag, m = this.mot; if (this.publik < M.publik || this.klar || this.fall || !m || !['fri', 'block', 'slag'].includes(j.lage) || m.lage === 'kastar') return false; this.publik = 0; this.slammar++; j.fran = j.x; j.byt('slamkliv', 0.8); m.byt('yr', 4); this.sag('slam', { vem: j }); return true; }
  bytMan() { const j = this.jag; if (!['tag', 'boss'].includes(this.typ) || j.lage !== 'fri' || this.klar || this.fall) return false; const p = this.F.find((f) => f.lag === 0 && f !== j && !f.slut); if (!p) return false; this.vaxla(j, p); return true; }
  vaxla(ut, in_) { in_.styrd = ut.styrd; ut.styrd = false; if (this.jag === ut) this.jag = in_; ut.inne = false; in_.inne = true; ut.byt('fri'); in_.byt('in', 0.5); in_.x = ut.lag ? KANT - 2 : -KANT + 2; ut.x = ut.lag ? KANT + 6 : -KANT - 6; this.jubel(8, 'byte', this.jag); this.sag('byte', { in: in_ }); this.valjMal(); }
  kanKlattra() { const j = this.jag; return this.typ === 'stege' && !this.klar && j.lage === 'fri' && this.mot?.lage === 'nere'; }
  klattra() { if (!this.kanKlattra()) return false; this.jag.x = 0; this.jag.byt('klattrar', 9); return true; }
  // ---------- slag, grepp och kast ----------
  slag(f) { f.kombo = f.komboT > 0 ? Math.min(3, f.kombo + 1) : 1; f.komboT = 0.75; f.byt('slag', (f.kombo === 3 ? 0.46 : 0.3) / f.fart); f.traffat = false; this.sag('svisch', { f }); return 'slag'; }
  slagTraff(f) {
    const m = f.mal; f.traffat = true; if (!m || Math.abs(m.x - f.x) > NARA + 5 || ['nere', 'upp', 'kastas', 'kastar', 'slamhopp', 'slamkliv', 'slamsikt', 'rephopp', 'in'].includes(m.lage)) return; const tungt = f.kombo === 3 || f.typ === 'tungt';
    if (m.lage === 'block') { this.sag('blockat', { f: m, av: f }); if (m === this.jag) { this.block++; this.jubel(11, 'block', m); this.onskat('block'); } f.byt('yr', m === this.jag ? 1.15 : 0.5); f.kombo = 0; return; }
    if (this.regel === 'barakast' && f === this.jag) { this.sag('klirr', { f }); return; }
    const brot = m.lage === 'grip' || (m.lage === 'vind' && m.typ === 'grepp'); this.traffa(m, tungt ? M.tungt : M.slag, f); this.sag('traff', { f: m, av: f, tungt, brot }); if (f === this.jag) { this.jubel(tungt ? 9 : 2.5, tungt ? 'kombo' : 'slag', f); if (tungt) this.onskat('kombo'); if (brot) this.jubel(8, 'brott', f); }
    if (m.liv <= 0) return this.golva(m, 2.6); if (!m.styrd && !brot && (m.skydd > 0 || (m.lage === 'vind' && !tungt))) { this.sag('stark', { f: m }); return; } m.x = klamp(m.x + f.vand * (tungt ? 9 : 2), -KANT, KANT); m.byt('traff', tungt ? 0.55 : 0.28); if (!m.styrd) m.tank = Math.min(m.tank, mellan(0.25, 0.8)); if (tungt) { f.kombo = 0; f.komboT = 0; m.skydd = 0.9; }
  }
  gripTraff(f) {
    const m = f.mal; if (!m || Math.abs(m.x - f.x) > NARA + 6 || !['fri', 'block', 'traff', 'yr', 'vind', 'grip', 'slag'].includes(m.lage)) { f.byt('fri'); f.kyla = 0.25; this.sag('miss', { f }); return; }
    if (m.lage === 'vind' && m.typ === 'slag' && f.styrd) { this.traffa(f, M.slag * 1.2, m); f.byt('traff', 0.5); m.byt('fri'); m.tank = 0.7; f.kyla = 0.3; this.sag('motslag', { f }); return; }
    // den som står stadigt kan stå emot. Den som är yr, träffad eller blockar går alltid att kasta
    const spjarn = m.lage !== 'fri' || this.guide ? 0 : m.styrd ? 0 : 0.28 + m.svar * 0.42 + (m.skydd > 0 ? 0.25 : 0); if (slump() < spjarn) { if (f.styrd && slump() < m.svar * 0.75) { this.sag('vandning', { f: m }); return this.borjaKast(m, f, kastFor(m.id, ['upp', 'fram', 'bak', 'ner'][Math.floor(slump() * 4)])); } f.byt('fri'); f.kyla = 0.5; m.tank = Math.min(m.tank, 0.5); f.x -= f.vand * 5; this.sag('klirr', { f }); return; }
    this.borjaKast(f, m, kastFor(f.id, f.vill || 'upp'));
  }
  borjaKast(f, m, k) { const [, ko, v = 0] = KAST[k], [tid, duns] = KOREO[ko], q = 1.04 - f.fart * 0.04; f.byt('kastar', tid * q, k); f.duns = duns * q; f.offer = m; f.koreo = ko; f.varv = v; m.byt('kastas', 9, k); m.av = f; m.x = f.x + f.vand * NARA * 0.7; m.vand = -f.vand; this.sag('grepp', { f, m, k }); }
  kastDuns(f) {
    const m = f.offer; f.duns = 0; const bak = KAST[f.typ][0] === 'bak', langt = { rep: 14, axel: 18, sving: 24, raket: 10, press: 12 }[f.koreo] || 9; m.x = klamp(f.x + f.vand * (bak ? -1 : 1) * langt, -KANT, KANT); this.traffa(m, M.kast, f); this.sag('duns', { f: m, av: f, k: f.typ, n: 1 });
    if (f === this.jag) { this.kast++; this.jubel(15, f.typ, f); this.onskat('kast'); this.onskat('kast.' + KAST[f.typ][0]); } this.golva(m, m.liv <= 0 ? 2.8 : f.styrd ? 1.45 : 1.5);
  }
  golva(m, tid) { if (m.lage === 'kastar' && m.offer) { m.offer.byt('fri'); m.offer = null; } m.byt('nere', tid * (m.styrd ? 0.62 : 1)); m.kombo = 0; if (m.liv <= 0 && this.typ === 'kaos') { m.byt('ute'); this.sag('utslagen', { f: m }); this.valjMal(); if (m === this.jag) this.avgor(1, 'kaos'); else if (this.inne().length < 2) this.avgor(0, 'kaos'); } }
  // ---------- specialkastet: sikta när ringen krymper till strecket ----------
  slamTryck() { const j = this.jag, d = Math.abs(j.t / j.tid - 0.72); const k = d < 0.09 ? 1 : d < 0.2 ? 0.8 : 0.6; this.slamKraft = k; j.byt('slamhopp', 0.62); this.sag('slamhopp', { k }); return 'slam'; }
  slamDuns() { const j = this.jag, m = this.mot, k = this.slamKraft || 0.6; j.x = klamp(m.x - j.vand * 8, -KANT, KANT); this.traffa(m, M.slam * k, j); this.show += 30 * k; this.kastaMynt(3); this.sag('slamduns', { f: m, k }); this.onskat('slam'); j.byt('fri'); this.golva(m, 2.4); for (const f of this.inne()) if (f !== j && f !== m && f.lag !== j.lag) this.golva(f, 1.2); }
  // ---------- fällningen: tryck när domaren slår i mattan ----------
  borjaFall(f, m) { m.fallningar++; const svag = m.liv <= 0; f.byt('faller'); m.byt('falld'); f.x = m.x - f.vand * 2; const mitt = f === this.jag; this.fall = { f, m, mitt, n: 0, t: 0, ratt: 0, tryckt: false, takt: M.takt * (mitt ? 1 : 1.05), krav: mitt ? (this.guide ? 0 : svag ? 1 : 2) : 0, fonster: mitt ? M.fonster : Math.max(0.12, 0.25 - m.fallningar * 0.025) }; this.sag('fall', { mitt }); }
  // avstånd i sekunder till närmaste taktslag
  taktfel() { const p = this.fall; return p.t - p.takt; }
  fallTryck() { const p = this.fall; if (p.tryckt || p.t < p.takt * 0.35) return ''; p.tryckt = true; const bra = Math.abs(this.taktfel()) <= p.fonster; if (bra) { p.ratt++; this.sag('takt', { bra: true, mitt: p.mitt }); if (!p.mitt && p.ratt >= (p.m.liv <= 0 ? 2 : 1)) { this.sparka(p); return 'spark'; } } else this.sag('takt', { bra: false, mitt: p.mitt }); return bra ? 'takt' : 'fel'; }
  sparka(p) { this.fall = null; p.m.liv = Math.max(p.m.liv, p.m.maxliv * (p.mitt ? 0.13 : 0.2)); p.m.byt('upp', 0.5); p.f.byt('traff', 0.55); p.f.x -= p.f.vand * 7; this.show += 8; this.sag('sparkut', { f: p.m, mitt: p.mitt }); if (p.m === this.jag) this.jubel(16, 'sparkut', this.jag); }
  fallSteg(h) {
    const p = this.fall; p.t += h; if (p.t >= p.takt && !p.slagit) { p.slagit = true; this.sag('rakna', { n: p.n + 1, mitt: p.mitt }); }
    if (p.t < p.takt + p.fonster * 0.55 && !(p.tryckt && p.t >= p.takt)) return; if (!p.slagit) return;
    p.n++; if (p.n >= 3) { if (p.mitt && p.ratt < p.krav) return this.sparka(p); this.fall = null; return this.avgor(p.f.lag, 'fall'); }
    if (p.mitt && p.n === 2 && p.ratt === 0 && p.krav > 0) return this.sparka(p); p.t -= p.takt; p.slagit = false; p.tryckt = false;
  }
  avgor(lag, hur) { if (this.klar) return; this.klar = { vinst: lag === 0, hur, tid: this.tid, show: this.show, mynt: this.mynt, stjarnor: Math.max(lag === 0 ? 1 : 0, this.stjarnor()), onskade: this.onskade, slammar: this.slammar, kast: this.kast, block: this.block, skada: Math.round(this.skada), fallningar: this.jag.fallningar }; for (const f of this.F) if (f.inne && f.lage !== 'ute') f.byt(f.lag === lag ? 'seger' : f.lage === 'falld' || f.lage === 'nere' ? 'nere' : 'forlust', 99); this.sag('slut', this.klar); }
  stjarnor() { const s = this.show; return s > 420 ? 5 : s > 330 ? 4 : s > 245 ? 3 : s > 160 ? 2 : s > 70 ? 1 : 0; }
  // ---------- motståndarna tänker ----------
  tank(f, h) {
    const m = f.mal; if (!m || f.lage !== 'fri' || this.guide) return; f.tank -= h; const av = Math.abs(m.x - f.x); if (f.tank > 0) return; f.tank = mellan(0.75, 1.5) * (f.takt || 1);
    if (f.lag === 1 && (this.typ === 'tag') && f.liv < f.maxliv * 0.35) { const p = this.F.find((q) => q.lag === 1 && q !== f && !q.slut && q.liv > f.liv); if (p) return this.vaxla(f, p); }
    if (m.lage === 'nere') { if (this.typ === 'stege') { if (av < 60) { f.x = 0; f.byt('klattrar', 1.6 + f.svar); } return; } if (this.kanFalla(m) && av < NARA + 14 && !this.fall) return this.borjaFall(f, m); f.tank = 0.5; return; }
    if (av > NARA + 6 || ['kastas', 'kastar', 'slamkliv', 'slamsikt', 'slamhopp', 'in'].includes(m.lage)) { f.tank = 0.25; return; }
    const r = slump(), blockar = m.lage === 'block'; if (r < 0.16 + f.svar * 0.1 && !blockar) f.byt('block', mellan(0.7, 1.2)); else if (r < 0.26 - f.svar * 0.12) f.byt('ret', 0.9); else if (r < (blockar ? 0.35 : 0.66)) f.byt('vind', f.vind, 'slag'); else f.byt('vind', f.vind * 1.12, 'grepp');
  }
  // ---------- ett steg ----------
  steg(dt) { this.rest += Math.min(dt, 0.1); while (this.rest >= H) { this.rest -= H; this.takt(H); } }
  takt(h) {
    if (this.paus > 0) { this.paus -= h; return; } this.tid += h; for (const f of this.F) f.t += h; if (this.klar) return; if (this.fall) { this.fallSteg(h); return; }
    if (this.onskan) { this.onskan.t -= h; if (this.onskan.t <= 0) { this.onskan = null; this.onskT = mellan(8, 12); this.sag('onskslut', {}); } } else if ((this.onskT -= h) <= 0) { const v = ['kast', 'kombo', 'kast.' + ['upp', 'fram', 'bak', 'ner'][Math.floor(slump() * 4)], ...(this.blockera ? ['block'] : []), ...(this.publik > 55 ? ['slam'] : [])].filter((q) => !(this.regel === 'barakast' && q === 'kombo')); this.onskan = { vad: v[Math.floor(slump() * v.length)], t: 9 }; this.sag('onskan', this.onskan); }
    this.valjMal();
    for (const f of this.F) {
      if (!f.inne) { if (!f.slut) f.liv = Math.min(f.maxliv, f.liv + 3 * h); continue; } if (f.lage === 'ute') continue; f.komboT -= h; f.kyla -= h; if (f.skydd > 0) f.skydd -= h; const m = f.mal;
      if (m && LEDIG.has(f.lage)) { f.vand = m.x >= f.x ? 1 : -1; const av = Math.abs(m.x - f.x), vill = NARA; f.gar = 0; if (f.lage === 'fri' && !this.guide | this.tid > 0) { if (av > vill + 1 && f.lage === 'fri') { const s = 26 * f.fart * h * (f.styrd ? 1.25 : 1); f.x += f.vand * Math.min(s, av - vill); f.gar = 1; } else if (av < vill - 2) { f.x = klamp(f.x - f.vand * 14 * h, -KANT, KANT); f.gar = -1; } } }
      switch (f.lage) {
        case 'fri': if (!f.styrd) this.tank(f, h); break;
        case 'block': if (f.tid && f.t >= f.tid) f.byt('fri'); break;
        case 'vind': if (f.t >= f.tid) { if (f.typ === 'slag') { f.kombo = 0; f.byt('slag', 0.4, 'tungt'); f.traffat = false; } else { f.vill = ['upp', 'fram', 'bak', 'ner'][Math.floor(slump() * 4)]; f.byt('grip', 0.16); } } break;
        case 'slag': if (!f.traffat && f.t >= f.tid * 0.4) this.slagTraff(f); if (f.lage === 'slag' && f.t >= f.tid) f.byt('fri'); break;
        case 'grip': if (f.t >= f.tid) this.gripTraff(f); break;
        case 'kastar': if (f.duns && f.t >= f.duns) this.kastDuns(f); if (f.lage === 'kastar' && f.t >= f.tid) { f.offer = null; f.byt('fri'); } break;
        case 'kastas': if (!f.av || f.av.lage !== 'kastar') f.byt('nere', 0.8); break;
        case 'traff': case 'yr': case 'ret': case 'upp': case 'in': if (f.t >= f.tid) f.byt('fri'); break;
        case 'nere': if (f.t >= f.tid) { if (this.guide && !f.styrd && this.kanFalla(f)) break; if (f.liv <= 0 && this.typ !== 'stege' && this.typ !== 'kaos') { const o = f.mal; if (!f.styrd && f.t < f.tid + 2.2) break; if (!f.styrd && o) { f.liv = f.maxliv * 0.12; } else if (f.styrd) f.liv = f.maxliv * 0.06; } if (f.liv <= 0) f.liv = f.maxliv * 0.3; f.byt('upp', 0.45); f.tank = mellan(0.05, 0.4); if (!f.styrd && !this.guide) f.skydd = 1.4 + f.svar * 1.2; } break;
        case 'slamkliv': if (f.t >= f.tid) f.byt('slamsikt', 1.5); break;
        case 'slamsikt': if (f.t >= f.tid) { this.slamKraft = 0.6; f.byt('slamhopp', 0.62); } break;
        case 'slamhopp': if (f.t >= f.tid) this.slamDuns(); break;
        case 'rephopp': if (f.t >= f.tid) { const o = f.mal; f.byt('fri'); if (o?.lage === 'nere') { f.x = klamp(o.x - f.vand * 9, -KANT, KANT); this.traffa(o, M.hopp, f); this.jubel(17, 'rephopp', f); this.sag('duns', { f: o, av: f, k: 'rephopp', n: 0.8 }); o.byt('nere', 1.2); } else { f.byt('nere', 1.1); this.sag('duns', { f, k: 'miss', n: 0.7 }); } } break;
        case 'klattrar': if (f === this.jag) { if (!m || m.lage !== 'nere') { this.stege = Math.max(0, this.stege - 0.12); f.byt('traff', 0.6); f.x = -14 * f.vand; this.sag('ramlar', { f }); } } else { this.stegeMot += h * 0.11 * (0.6 + f.svar); if (this.stegeMot >= 1) this.avgor(1, 'stege'); else if (f.t >= f.tid || !m || m.lage !== 'nere') { f.x = 14; f.byt('fri'); } } break;
      }
    }
    // två brottare står aldrig i varandra
    const l = this.inne().filter((f) => LEDIG.has(f.lage)); for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const d = l[j].x - l[i].x; if (Math.abs(d) < 8) { const s = (d >= 0 ? 1 : -1) * (8 - Math.abs(d)) * 0.5; l[i].x = klamp(l[i].x - s, -KANT, KANT); l[j].x = klamp(l[j].x + s, -KANT, KANT); } }
  }
}

// En låtsad spelare med mänskliga reaktioner: läser motståndaren (las 0–1), träffar takten (takt 0–1) och varierar sig (variera 0–1).
export class Spelare {
  constructor(m, { las = 0.6, takt = 0.7, variera = 0.6, reaktion = 0.32 } = {}) { Object.assign(this, { m, las, takt, variera, reaktion, vila: 0.6, sag: '', slipp: 0 }); }
  steg(h) {
    const { m } = this, j = m.jag, o = m.mot; if (m.klar) return; if (this.slipp > 0 && (this.slipp -= h) <= 0) m.hall(false);
    if (m.fall) { const p = m.fall; if (p.tryckt) return; if (p.id !== p.n) { p.id = p.n; p.sikte = p.takt + (slump() < this.takt ? mellan(-0.5, 0.5) * p.fonster : mellan(-2.4, -1.2) * p.fonster); } if (p.t >= p.sikte) m.tryck(); return; }
    if (j.lage === 'slamsikt') { if (j.t / j.tid >= 0.72 + (1 - this.takt) * mellan(-0.3, 0.25)) m.tryck(); return; } if (j.lage === 'klattrar') { if ((this.vila -= h) <= 0) { m.tryck(); this.vila = 0.17; } return; }
    if (!o) return; if (o.lage === 'vind' && this.sag !== o && slump() < 1) { this.sag = o; this.vila = Math.max(this.vila, this.reaktion); this.vet = slump() < this.las; } else if (o.lage !== 'vind' && this.sag === o) this.sag = ''; if ((this.vila -= h) > 0) return;
    if (m.publik >= 100 && m.slam()) { this.vila = 0.5; return; } if (m.kanKlattra() && o.t < 0.5) { m.klattra(); this.vila = 0.2; return; } if (o.lage === 'vind' && this.vet) { if (o.typ === 'slag' && m.blockera) { m.hall(true); this.slipp = o.tid - o.t + 0.35; this.vila = this.slipp + 0.2; } else if (o.typ === 'grepp') { m.tryck(); this.vila = 0.3; } else this.vila = 0.4; return; }
    if (o.lage === 'nere') { if (m.kanFalla(o)) m.tryck(); else if (m.rephopp && o.t < 0.4 && slump() < 0.6) m.svep('upp'); this.vila = 0.35; return; } if ((m.typ === 'tag' || m.typ === 'boss') && j.liv < j.maxliv * 0.3 && m.bytMan()) { this.vila = 0.8; return; }
    const vill = m.onskan?.vad || ''; let dir = ['upp', 'fram', 'bak', 'ner'][Math.floor(slump() * (slump() < this.variera ? 4 : 1))]; if (vill.startsWith('kast.') && slump() < this.las) dir = vill.slice(5);
    if (j.kombo > 0 && j.komboT > 0 && j.kombo < 3) { m.tryck(); this.vila = 0.24; return; } if (slump() < (o.lage === 'block' || o.lage === 'yr' ? 0.85 : 0.42)) m.svep(dir); else m.tryck(); this.vila = mellan(0.45, 1.1);
  }
}
