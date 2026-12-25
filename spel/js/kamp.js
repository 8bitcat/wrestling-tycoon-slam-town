// En match på skärmen: styrningen med en tumme, poängtavlan, publikens rop och entrén.
import { Match } from './match.js';
import { KAST, BROTTARE, riktFor } from './brottare.js';
import { motstand } from './balans.js';
import { $, el, knapp, small, visaRuta, ruta, stangRuta } from './ui.js';
import { ikon, rit } from './ikoner.js';
import { ansikte, helbild } from './figur.js';
import { POSE } from './poser.js';
import * as Ljud from './ljud.js';
import * as Guide from './guide.js';
import { kann } from './mobil.js';
import { t } from './ord.js';

export const brottarnamn = (id) => t('b.' + id);
export const portratt = (look, st = 1.5, min = '', vand = 1) => rit(ansikte(look, min, vand), st, 'portratt');
export const helfigur = (look, pose = 'seger1', min = 'glad') => rit(helbild(look, POSE[pose], min), 2, 'helfigur');
const RIKTPIL = { upp: 0, hoger: 90, ner: 180, vanster: 270 };

export class Kamp {
  constructor({ scen, aff, lag, mot, niva, blockera, rephopp, publik = 0, guide = false, larBlock = false, klar, lamna, start }) {
    Object.assign(this, { scen, aff, guide, larBlock, klarnu: klar, lamna, paus: false, slut: false, hint: '', slagen: 0, ned: null, visat: {} });
    const regel = aff.typ === 'gala' ? aff.regel : '', sv = motstand(niva); this.m = new Match({ typ: aff.typ, regel, lag, mot, svarighet: sv, guide, blockera: blockera && regel !== 'enkling', rephopp, publik: regel === 'hogljud' ? 50 : publik, sag: (k, d) => this.handelse(k, d) }); this.bygg(); Ljud.stallLage('match'); Ljud.spela('klocka'); guide || small(t('p.klar'), innerWidth / 2, scen.punkt(0, 74).y, 'stor'); start?.();
    if (guide) this.guidesteg('slag');
  }
  bygg() {
    const m = this.m, Y = $('#kamp'); Y.hidden = false; Y.textContent = ''; Y.className = 'typ-' + m.typ; const plat = (f, sida) => { const p = el('div', 'plat ' + sida, [portratt(this.scen.look(f), 2, '', sida === 'h' ? -1 : 1), el('div', 'pl', [el('b', '', brottarnamn(f.id)), el('div', 'liv', [el('i', 'efter'), el('i', 'nu')])])]); p.f = f; return p; };
    this.jagP = plat(m.jag, 'v'); this.mots = el('div', 'motst'); this.topp = el('div', 'ktopp', [this.jagP, knapp(ikon('paus', 2), () => this.pausa(), 'rund kpaus', t('m.paus')), this.mots]); this.plat = plat;
    this.rop = el('div', 'rop'); this.pub = el('div', 'pub', [el('i'), el('span', '', t('m.publik'))]); this.slamk = knapp([el('b', '', t('m.slam'))], () => { if (m.slam()) this.rorelse('slam'); }, 'slamkn', t('m.slam')); this.slamk.hidden = true; this.byt = knapp([el('span', 'bytb'), t('m.byt')], () => m.bytMan(), 'bytkn'); this.byt.hidden = !['tag', 'boss'].includes(m.typ); this.klattra = knapp([ikon('hojd', 2), t('m.klattra')], () => m.klattra(), 'klattkn guld'); this.klattra.hidden = true;
    this.kompass = el('div', 'kompass'); this.rad = el('div', 'krad'); this.yta = el('div', 'yta'); const under = el('div', 'under', [el('div', 'pubrad', [this.pub, this.slamk]), this.kompass, this.byt, this.klattra]); under.style.top = this.scen.punkt(0, -41).y + 'px'; this.rad.style.top = this.scen.punkt(0, -14).y + 'px'; this.rop.style.top = this.scen.punkt(0, 108).y + 'px'; Y.append(this.yta, this.topp, this.rop, this.rad, under); this.kompassen(); this.kopplaYta(); this.sidor = '';
  }
  // kastens namn runt en näve, så att man ser vad varje svep gör
  kompassen() { const j = this.m.jag, k = BROTTARE[j.id].kast, v = j.vand, nyckel = j.id + v; if (this.kn === nyckel) return; this.kn = nyckel; const rad = { upp: k[0], [v > 0 ? 'hoger' : 'vanster']: k[1], [v > 0 ? 'vanster' : 'hoger']: k[2], ner: k[3] }; this.kompass.textContent = ''; for (const r of ['upp', 'vanster', 'hoger', 'ner']) { const p = ikon('hojd', 2); p.style.transform = `rotate(${RIKTPIL[r]}deg)`; this.kompass.append(el('div', 'kd ' + r, [p, el('span', t('kast.' + rad[r]).split(/[ -]/).some((o) => o.length > 9) ? 'lng' : '', t('kast.' + rad[r]))])); } this.kompass.append(el('div', 'nav', [ikon('nave', 2), el('span', '', t('m.slag'))])); if (this.m.blockera) this.kompass.append(el('div', 'hblock', [ikon('skold', 2), t('m.block')])); }
  // ---------- tummen: tryck = slag, svep = kast, håll = blockera ----------
  kopplaYta() {
    const Y = this.yta, m = this.m; let n = null; const slapp = () => { if (n?.hall) m.hall(false); clearTimeout(n?.ur); n = null; this.kompass.classList.remove('haller'); };
    Y.addEventListener('pointerdown', (e) => { if (this.paus || n) return; e.preventDefault(); const genast = m.fall || ['slamsikt', 'klattrar'].includes(m.jag.lage) || (m.mot?.lage === 'nere' && m.kanFalla(m.mot) && Math.abs(m.mot.x - m.jag.x) < 23 && m.jag.lage === 'fri'); n = { id: e.pointerId, x: e.clientX, y: e.clientY, klar: genast }; if (genast) { this.rorelse(m.tryck()); return; } n.ur = setTimeout(() => { if (!n || n.klar || !m.blockera) return; n.hall = n.klar = true; m.hall(true); this.kompass.classList.add('haller'); kann(); this.rorelse('hall'); }, 170); });
    Y.addEventListener('pointermove', (e) => { if (!n || n.id !== e.pointerId || (n.klar && !n.hall)) return; const dx = e.clientX - n.x, dy = e.clientY - n.y; if (Math.hypot(dx, dy) < 26) return; if (n.hall) { m.hall(false); n.hall = false; this.kompass.classList.remove('haller'); } n.klar = true; clearTimeout(n.ur); const r = Math.abs(dx) > Math.abs(dy) ? ((dx > 0) === (m.jag.vand > 0) ? 'fram' : 'bak') : dy < 0 ? 'upp' : 'ner'; this.lys(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'hoger' : 'vanster') : dy < 0 ? 'upp' : 'ner'); this.rorelse(m.svep(r)); });
    const upp = (e) => { if (!n || n.id !== e.pointerId) return; const k = n.klar; slapp(); if (!k) { this.lys('nav'); this.rorelse(m.tryck()); } }; Y.addEventListener('pointerup', upp); Y.addEventListener('pointercancel', slapp); this.slappTumme = slapp;
  }
  lys(k) { const e = this.kompass.querySelector('.' + k); if (e) { e.classList.remove('lys'); void e.offsetWidth; e.classList.add('lys'); } }
  rorelse(vad) { if (vad) kann(vad === 'slag' ? 'LIGHT' : 'MEDIUM'); if (this.visat.block === 1 && vad === 'hall') { this.visat.block = 2; this.vantar = false; Guide.bort(); } }
  pausa() { if (this.slut || this.paus) return; this.paus = true; this.slappTumme(); visaRuta('paus', 9, (stang) => ruta(t('m.paus'), [knapp(t('m.fortsatt'), stang, 'guld bred'), el('p', 'liten', t('m.gefraga')), knapp(t('m.ge'), () => { this.lamnar = true; stang(); }, 'bred')], null), () => { this.paus = false; if (this.lamnar) { this.stang(); this.lamna(); } }); }
  // ---------- det som händer ----------
  handelse(k, d) {
    const S = this.scen, m = this.m; if (!m) return; S.handelse(k, d, m); const p = (f, h = 60) => S.punkt(f.x, h), min = d?.f === m.jag, ord = (s, f, kl, h) => { const q = p(f, h); small(t(s), q.x, q.y, kl); };
    switch (k) {
      case 'svisch': if (d.f === m.jag) Ljud.spela('svisch'); break; case 'traff': Ljud.spela(d.tungt ? 'tungt' : 'traff'); if (min) kann('HEAVY'); if (d.brot && d.av === m.jag) ord('p.brott', d.f, 'bra'); if (d.av === m.jag) this.guideSlag(d); break; case 'blockat': Ljud.spela('block'); ord('p.block', d.f, min ? 'bla' : ''); break; case 'stark': Ljud.spela('block'); ord('p.stark', d.f, ''); break; case 'miss': if (min) ord('p.miss', d.f, 'gra'); break; case 'vandning': ord('p.vandning', d.f, min ? 'bra' : 'rod'); break;
      case 'grepp': { Ljud.spela('grepp'); const q = S.punkt(0, 84); if (d.f === m.jag || d.f.lag === 0) small(t('kast.' + d.k), innerWidth / 2, q.y, 'kast'); break; } case 'duns': Ljud.spela('duns'); kann('HEAVY'); if (d.k === 'rephopp') small(t('kast.rephopp'), innerWidth / 2, S.punkt(0, 84).y, 'kast'); if (d.av === m.jag) this.guideKast(d); break; case 'jubel': if (d.n > 5) Ljud.spela('jubel'); if (d.trott) { Ljud.spela('trott'); if ((this.trott = (this.trott || 0) + 1) % 3 === 1 && !this.guide) small(t('p.trott'), innerWidth / 2, S.punkt(0, 100).y, 'gra'); } break;
      case 'mynt': Ljud.spela('mynt'); break; case 'onskan': this.ropa(d.vad); break; case 'onskslut': this.ropa(null); break; case 'onskat': this.ropa(null); Ljud.spela('vral'); small(t('p.onskat'), innerWidth / 2, S.punkt(0, 104).y, 'guldig'); break; case 'slam': Ljud.spela('vral'); this.ropa(null); small(t('slam.' + BROTTARE[m.jag.id].slam), innerWidth / 2, S.punkt(0, 104).y, 'guldig'); break; case 'slamhopp': Ljud.spela('hopp'); small(t(d.k === 1 ? 'p.perfekt' : d.k > 0.7 ? 'p.bra' : 'p.fel'), innerWidth / 2, S.punkt(0, 86).y, d.k === 1 ? 'bra' : ''); break; case 'slamduns': Ljud.spela('slam'); kann('HEAVY'); break;
      case 'fall': this.guideFall(); break; case 'takt': Ljud.spela(d.bra ? 'takt' : 'fel'); if (!d.bra) small(t('p.fel'), innerWidth / 2, S.punkt(0, 84).y, 'gra'); else kann(); break; case 'rakna': Ljud.spela('matta'); kann('MEDIUM'); small(t(['p.ett', 'p.tva', 'p.tre'][d.n - 1]), innerWidth / 2, S.punkt(0, 100).y, d.mitt ? 'rakna' : 'rakna rod'); break; case 'sparkut': Ljud.spela('vral'); ord('p.sparkut', d.f, min ? 'bra' : 'rod', 30); break; case 'steg': Ljud.spela('steg'); break; case 'ramlar': Ljud.spela('duns'); break; case 'byte': Ljud.spela('grepp'); ord('p.byte', d.in, 'bla'); break; case 'utslagen': ord('p.ute', d.f, 'rod', 20); break; case 'rephopp': Ljud.spela('hopp'); break;
      case 'slut': this.slut = true; Guide.bort(); this.ropa(null); this.slappTumme(); Ljud.spela('klocka'); setTimeout(() => Ljud.spela(d.vinst ? 'vinst' : 'forlust'), 500); setTimeout(() => { this.stang(); this.klarnu(d); }, d.vinst ? 2600 : 2000); break;
    }
  }
  ropa(vad) { this.rop.textContent = ''; if (vad) { this.rop.append(el('div', 'bubbla', t('o.' + vad))); Ljud.spela('jubel'); this.kompass.querySelectorAll('.vill').forEach((e) => e.classList.remove('vill')); this.villha = vad.startsWith('kast.') ? vad.slice(5) : ''; } else this.villha = ''; this.markera(); }
  markera() { this.kompass.querySelectorAll('.vill').forEach((e) => e.classList.remove('vill')); const v = this.m?.jag.vand; if (this.villha) this.kompass.querySelector('.' + ({ upp: 'upp', ner: 'ner', fram: v > 0 ? 'hoger' : 'vanster', bak: v > 0 ? 'vanster' : 'hoger' })[this.villha])?.classList.add('vill'); }
  // ---------- guiden i första matchen ----------
  guidesteg(s) { this.gs = s; const hoppa = () => this.avbrytGuide?.(); if (s === 'slag') Guide.visa({ id: 'slag', text: t('x.slag'), hand: 'tryck', hoppa }); if (s === 'svep') Guide.visa({ id: 'svep', text: t('x.svep'), hand: 'svep', hoppa }); if (s === 'svep2') Guide.visa({ id: 'svep2', text: t('x.svep2'), hand: 'svepupp', hoppa }); if (s === 'falla') Guide.visa({ id: 'falla', text: t('x.falla'), hand: 'tryck', hoppa }); if (s === 'takt') Guide.visa({ id: 'takt', text: t('x.takt'), hand: 'tryck', hoppa }); }
  guideSlag() { if (!this.guide || this.gs !== 'slag') return; if (++this.slagen >= 3) this.guidesteg('svep'); else Guide.andra(`${t('x.slag')} ${t('x.slagna', this.slagen)}`); }
  guideKast(d) { if (!this.guide || this.gs === 'takt') return; const m = d.f; if (m.liv <= m.maxliv * 0.2) this.guidesteg('falla'); else if (this.gs !== 'slag') this.guidesteg(this.gs === 'svep' ? 'svep2' : 'svep'); }
  guideFall() { if (this.guide && this.m.fall?.mitt) this.guidesteg('takt'); else if (!this.visat.takt) { this.visat.takt = 1; } }
  // ---------- varje bild ----------
  steg(dt) {
    const m = this.m; if (!this.paus && !this.vantar) m.steg(m.jag.lage === 'slamhopp' ? dt * 0.75 : dt); const j = m.jag, o = m.mot; if (this.guide && !this.slut && !m.fall && this.gs === 'takt' && o) this.guidesteg(o.lage === 'nere' ? 'falla' : 'svep'); if (this.guide && this.gs === 'falla' && o && o.lage !== 'nere' && !m.fall && j.lage === 'fri') this.guidesteg('svep');
    if (this.larBlock && !this.visat.block && o?.lage === 'vind' && o.typ === 'slag' && o.t > o.tid * 0.35 && j.lage === 'fri') { this.visat.block = 1; this.vantar = true; Guide.visa({ id: 'block', text: t('x.block'), hand: 'hall', hoppa: () => { this.visat.block = 2; this.vantar = false; Guide.bort(); } }); }
    // platarna
    if (this.jagP.f !== j) { const ny = this.plat(j, 'v'); this.jagP.replaceWith(ny); this.jagP = ny; } const ms = m.typ === 'tag' ? [o || m.F.find((f) => f.lag === 1 && f.inne)] : m.F.filter((f) => f.lag !== j.lag), nyckel = ms.map((f) => f?.id).join(); if (this.sidor !== nyckel) { this.sidor = nyckel; this.mots.textContent = ''; for (const f of ms) if (f) this.mots.append(this.plat(f, 'h')); this.mots.classList.toggle('flera', ms.length > 1); } for (const p of [this.jagP, ...this.mots.children]) { const v = Math.round(p.f.liv / p.f.maxliv * 100); if (p.v !== v) { p.v = v; p.querySelectorAll('i').forEach((i) => { i.style.width = v + '%'; }); p.classList.toggle('lag', v <= 20); p.classList.toggle('ute', p.f.lage === 'ute'); } }
    const pu = Math.round(m.publik); if (this.pu !== pu) { this.pu = pu; this.pub.firstChild.style.width = pu + '%'; } const full = m.publik >= 100 && !m.fall && !this.slut && !j.lage.startsWith('slam'); if (this.slamk.hidden === full) { this.slamk.hidden = !full; this.pub.hidden = full; if (full) Ljud.spela('full'); } const kl = m.kanKlattra(); if (this.klattra.hidden === kl) this.klattra.hidden = !kl; if (!this.byt.hidden) { const pr = m.F.find((f) => f.lag === 0 && f !== j), b = Math.round(pr.liv / pr.maxliv * 10); if (this.bb !== pr.id + b) { this.bb = pr.id + b; this.byt.firstChild.replaceWith(el('span', 'bytb', [portratt(this.scen.look(pr), 1), el('i', 'bl')])); this.byt.querySelector('.bl').style.width = b * 10 + '%'; } }
    if (this.kn !== j.id + j.vand) { this.kompassen(); this.markera(); } Ljud.publik(this.scen.jubel);
    // raden över mattan säger vad ett tryck gör just nu
    let h = ''; if (!this.guide && !this.slut) { if (m.fall) h = m.fall.mitt ? 'm.takt' : 'm.sparka'; else if (j.lage === 'slamsikt') h = 'm.sikta'; else if (j.lage === 'klattrar') h = 'm.klattrar'; else if (o?.lage === 'nere' && m.kanFalla(o) && j.lage === 'fri') h = 'm.falla'; } if (h !== this.hint) { this.hint = h; this.rad.textContent = h ? t(h) : ''; this.rad.className = 'krad' + (h ? ' syns' : ''); if (h === 'm.falla') Ljud.spela('klar'); } if (o?.lage === 'vind' && this.vsagt !== o.t0) { /* ljudet av en varning, en gång */ } if (o?.lage === 'vind' && o.t < 0.05 && !this.vl) { this.vl = 1; Ljud.spela(o.typ === 'slag' ? 'varna' : 'varnagrepp'); } else if (o?.lage !== 'vind') this.vl = 0;
  }
  stang() { const Y = $('#kamp'); Y.hidden = true; Y.textContent = ''; Guide.bort(); Ljud.stallLage('hem'); Ljud.publik(0.1); }
}

// ---------- entrén: fyra slag i takt medan brottaren går in ----------
export function entre({ scen, look, slag, klar }) {
  const Y = $('#kamp'); Y.hidden = false; Y.textContent = ''; Y.className = 'entre'; const T = 0.62, forst = 1.7, antal = 5; let tid = 0, ratt = 0, senast = -1, slut = false; const rad = el('div', 'krad syns', t('e.takt')); rad.style.top = scen.punkt(0, -70).y + 'px'; const yta = el('div', 'yta'), namn = el('div', 'enamn', brottarnamn(look.id)); namn.style.top = scen.punkt(0, 112).y + 'px'; const pr = el('div', 'eprickar', Array.from({ length: antal }, () => el('i'))); pr.style.top = scen.punkt(0, -88).y + 'px';
  Y.append(yta, namn, rad, pr, knapp(t('m.hoppa'), () => avsluta(), 'liten ehoppa')); Ljud.entremelodi(look.id, T); scen.jubel = 0.6; const avsluta = () => { if (slut) return; slut = true; Y.hidden = true; Y.textContent = ''; scen.entre = null; klar(ratt); };
  yta.addEventListener('pointerdown', () => { const i = Math.round((tid - forst) / T); if (i < 0 || i >= antal || i <= senast) return; senast = i; const fel = Math.abs(tid - forst - i * T), bra = fel < 0.17; pr.children[i].className = bra ? 'ja' : 'nej'; if (bra) { ratt++; scen.jubel = 1; scen.vagar = 0; scen.blink = 0.5; scen.effekt(slag); Ljud.spela('takt'); Ljud.spela('jubel'); kann('MEDIUM'); } else { Ljud.spela('fel'); } });
  scen.entre = { look, slag, p: 0, takt: 0 }; return { steg(dt) { tid += dt; const i = Math.max(0, Math.ceil((tid - forst - 0.17) / T)); scen.entre && Object.assign(scen.entre, { p: Math.min(1, tid / (forst + antal * T)), sikt: i < antal ? 1 - (forst + i * T - tid) / 0.9 : -1 }); if (tid > forst + antal * T + 0.35) avsluta(); } };
}
