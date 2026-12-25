// Brottarna: skulpterade kroppar på ett skelett. Allt ritas om för varje bild, så inga bildpunkter vrids eller förstoras.
import { BROTTARE } from './brottare.js';
import { Skulpt, toner } from './skulpt.js';
import { DRAKT, SKO, GULD, KORTA } from './drakter.js';
import { HAR, MASKRIT, SKAGG, Huvud, ansiktsdrag } from './huvud.js';
const RAD = Math.PI / 180, { Pix } = window.ARK;
// domaren Fru Flink och chefen själv (spelaren), som inte brottas
const ANDRA = { flink: { kropp: 'domare', hud: 0, har: ['knut', 0xb8b0c4], mask: null, drakt: 'domare', skor: 'sko' }, chef: { kropp: 'liten', hud: 1, har: ['kort', 0x6a3424], mask: null, drakt: 'chef', skor: 'sko' }, chefguld: { kropp: 'liten', hud: 1, har: ['kort', 0x6a3424], mask: null, drakt: 'kavaj', skor: 'spets' } };
export const vem = (id) => BROTTARE[id] || ANDRA[id];
export const ramp = toner, HUD = [0xe39a6c, 0xd28a58, 0xb26c3c, 0x86492a, 0x5e3624].map((c) => toner(c, 0.66));
export { DRAKT };
// ax = bröstkorgens halva bredd, mid = midjan, bal = höft till axel, arm/ben = tjocklek, la/lb = längd per led, h = huvudet
export const KROPP = {
  bred: { ax: 13.6, mid: 8.2, bal: 22.5, arm: 4.7, ben: 6.1, la: 12.4, lb: 15, h: 9, m: 1 }, liten: { ax: 10, mid: 7, bal: 18, arm: 3.6, ben: 4.6, la: 10.4, lb: 12, h: 8.8, m: 0.8 }, smal: { ax: 9.4, mid: 6.2, bal: 21, arm: 3.3, ben: 4.7, la: 12, lb: 16, h: 8.6, m: 0.4 },
  rund: { ax: 13, mid: 14, bal: 21, arm: 4.7, ben: 5.9, la: 12, lb: 13, h: 9.2, m: 0 }, jatte: { ax: 16, mid: 12, bal: 26, arm: 5.7, ben: 6.8, la: 14.6, lb: 16, h: 9.4, m: 0.9 }, domare: { ax: 8, mid: 6.2, bal: 17, arm: 2.8, ben: 3.8, la: 10, lb: 12.4, h: 8.4, m: 0 },
};
const kropp = (b) => KROPP[b.kropp], mjuk = (t) => t * t * (3 - 2 * t), klamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------- huvudet, sparat per min och vinkel ----------
const MINNE = new Map(), HB = 60;
function huvud(id, mask, min, vand, a) {
  const st = 12 * RAD, q = Math.round(a / st), n = `${id}|${mask}|${min}|${vand}|${((q % 30) + 30) % 30}`; let P = MINNE.get(n); if (P) return P;
  const b = vem(id), h = HUD[b.hud], H = Huvud(HB, vand, q * st); if (mask && mask !== 'ingen') MASKRIT[mask](H, h, min); else { ansiktsdrag(H, h, min, b); if (b.har) HAR[b.har[0]](H, toner(b.har[1])); if (b.skagg) SKAGG[b.skagg[0]](H, toner(b.skagg[1]), min); }
  P = Pix(HB, HB); H.S.baka((x, y, c) => { P.d[y * HB + x] = c; }); MINNE.set(n, P); if (MINNE.size > 500) MINNE.delete(MINNE.keys().next().value); return P;
}

// ---------- hela kroppen ----------
export const BW = 200, BH = 250, OX = 100, OY = 200;
const S = Skulpt(BW, BH);
export function rita(look, pose, { vand = 1, min = '', hojd = null, vit = 0 } = {}, ud) {
  const b = vem(look.id), k = kropp(b), h = HUD[b.hud], mask = look.mask ?? b.mask, dk = look.drakt && look.drakt !== 'egen' ? look.drakt : b.drakt, dr = DRAKT[dk], sko = SKO[b.skor] && (dr.sko ? [dr.sko, SKO[b.skor][1]] : SKO[b.skor]), kort = KORTA.has(dk); S.borja();
  const ro = pose.r * RAD, cr = Math.cos(ro), sr = Math.sin(ro), vrid = (x, y) => [x * cr + y * sr, -x * sr + y * cr], led = (p, a, l) => { const q = a * RAD; return [p[0] + Math.sin(q) * l, p[1] - Math.cos(q) * l]; };
  // lederna i kroppens egna mått: x framåt, y uppåt, höften i origo. Bröstet är vänt halvvägs mot oss
  const tb = pose.b * RAD, up = [Math.sin(tb), Math.cos(tb)], P = (u, y) => [up[0] * y + up[1] * u, up[1] * y - up[0] * u], brost = P(0, k.bal), hv = tb + pose.n * RAD * 0.9, nacke = P(0.8, k.bal + 1.5), hu = [nacke[0] + Math.sin(hv) * (k.h * 0.86) + 1.4 * Math.cos(hv), nacke[1] + Math.cos(hv) * (k.h * 0.86)];
  const arm = (s, [a, e]) => { const p = P(s, k.bal - 3.4), hog = Math.abs(a) > 120 ? 1.08 : 1, q = led(p, a + pose.b * 0.5, k.la * hog), r = led(q, a + pose.b * 0.5 + e, k.la * hog); return [p, q, r, a + pose.b * 0.5 + e]; }, ben = (s, [a, e]) => { const p = [s, -1.5], q = led(p, a, k.lb), r = led(q, a + e, k.lb); return [p, q, r, a + e]; };
  const fram = (a) => klamp((a - 35) / 55, 0, 1) * (a > 125 ? klamp((165 - a) / 40, 0, 1) : 1), A = arm(k.ax * (-0.84 + fram(pose.A[0]) * 0.62), pose.A), F = arm(k.ax * 0.82, pose.F), L = ben(k.mid * 0.42, pose.L), M = ben(-k.mid * 0.46, pose.M);
  const fl = k.ben * 0.8, alla = [[hu, k.h], [A[2], k.arm], [F[2], k.arm], [L[2], fl], [M[2], fl], [L[1], k.ben], [M[1], k.ben], [brost, k.ax * 0.85], [[0, 0], k.mid * 0.8], [A[1], k.arm], [F[1], k.arm]];
  let lagst = 999; for (const [p, r] of alla) lagst = Math.min(lagst, vrid(...p)[1] - r); const gy = hojd == null ? -lagst + pose.y : hojd, T = (p) => { const [x, y] = vrid(...p); return [OX + vand * x, OY - gy - y]; }, sv = -vand;
  const lem = (p, q, prof, R, f, dl) => { const [a, c] = T(p), [d, e] = T(q); S.lem(a, c, d, e, prof, R, f && ((t, s) => f(t, s * vand)), dl); };
  // ---------- armarna ----------
  const arma = dr.arm, linda = dr.linda || GULD, armen = (B, bak) => {
    const r = k.arm, d = bak ? -0.16 : 0; S.del();
    lem(B[0], B[1], [r * 1.16, r * 1.12, r * 0.94, r * 0.92, r * 0.78], h, (t, s) => { if (arma && t < arma) return dr.r; if (k.m) { if (Math.abs(t - 0.4) < 0.045 && s > -0.7) S.extra = -0.24 * k.m; else if (t > 0.48 && t < 0.92 && Math.abs(s - 0.3) < 0.13) S.extra = -0.12 * k.m; else if (t < 0.3) S.extra = 0.08; } return h; }, d);
    lem(B[1], B[2], [r * 0.8, r * 0.95, r * 0.82, r * 0.66], h, (t) => { if (arma > 1) return dr.r; if (t > 0.62 && t < 0.92) { S.extra = Math.floor(t * 20) % 2 ? -0.1 : 0.08; return linda; } if (t > 0.92) S.extra = -0.15; return h; }, d);
    const v = led(B[2], B[3], r * 0.55); S.del(true, false); const [x, y] = T(v), [x2, y2] = T(led(v, B[3] + 80, r * 0.5)); S.klot(x, y, r * 0.92, r * 0.86, h, { dl: d + 0.06, rot: 0 }); S.klot(x2, y2, r * 0.42, r * 0.4, h, { dl: d + 0.05 });
  };
  // ---------- benen ----------
  const foten = (B, d) => {
    const R = sko ? sko[0] : h, a = B[3] + 90 - (B[3] < -30 ? 18 : 0), r = k.ben * (b.skor === 'trasko' ? 0.82 : 0.7), hal = led(B[2], a, -r * 0.45), ta = led(B[2], a, k.ben * (b.skor === 'spets' ? 1.75 : 1.35)); S.del(true, false);
    lem(hal, ta, b.skor === 'trasko' ? [r * 0.92, r * 0.96, r * 1.06, r * 0.7] : b.skor === 'spets' ? [r, r * 0.8, r * 0.3] : [r, r * 0.95, r * 0.78], R, (t, s) => { S.extra = s < -0.55 ? -0.4 : 0; return R; }, d + 0.04);
    if (b.skor === 'trasko') { const n = led(led(hal, B[3], -r * 0.7), a, r * 0.55); S.del(true, false); lem(n, led(n, a, r * 0.5), [1.5, 1.2], h, null, d - 0.1); } if (b.skor === 'spets') { const u = led(ta, a + 60, 2.6); lem(ta, u, [r * 0.4, r * 0.25], R, null, d); } if (b.skor === 'platta') { const n = led(B[2], B[3], r * 0.9); lem(led(n, a, -r * 0.5), led(n, a, k.ben * 1.3), [1.6, 1.6], GULD, null, d); }
  };
  const benet = (B, bak) => {
    const r = k.ben, by = dr.byx, st = sko ? sko[1] : 0, d = bak ? -0.18 : 0; S.del();
    lem(B[0], B[1], [r * 1.16, r * 1.14, r * 1.0, r * 0.8], by, (t, s) => { const ty = !kort || t < 0.3; if (!ty && Math.abs(t - 0.32) < 0.035) S.extra = -0.3; else if (!ty && t > 0.42 && t < 0.86 && Math.abs(s - 0.25) < 0.13) S.extra = -0.14 * k.m; else if (ty && !kort && Math.abs(((t * 5 + s * 0.6) % 1) - 0.5) < 0.12) S.extra = -0.1; return ty ? by : h; }, d);
    lem(B[1], B[2], [r * 0.8, r * 0.95, r * 0.86, r * 0.64, r * 0.62], h, (t, s) => { if (st && t > 1 - st) { S.extra = t < 1 - st + 0.09 ? 0.3 : Math.abs(s - 0.55) < 0.14 && Math.floor(t * 16) % 2 ? 0.45 : 0; return sko[0]; } if (t < 0.1) S.extra = -0.1; return kort ? h : by; }, d);
    if (dr.skydd && kort) { const [x, y] = T(B[1]); S.del(true, false); S.klot(x + vand * r * 0.2, y, r * 0.62, r * 0.72, dr.skydd, { dl: d + 0.05 }); } foten(B, d);
  };
  // ---------- bålen, med bröst, mage och revben på bar hud ----------
  const muskler = (t, u) => {
    const m = 0.26; if (k.m === 0) { if (Math.abs(u - 0.3) < 0.07 && Math.abs(t - 0.24) < 0.03) S.extra = -0.5; else for (const c of [m - 0.42, m + 0.38]) { const q = (u - c) / 0.4; if (Math.abs(q) < 1 && Math.abs(t - 0.66 - 0.06 * q * q) < 0.025) S.extra = -0.24; } return; }
    let e = 0; for (const c of [m - 0.44, m + 0.4]) { const q = (u - c) / 0.44; if (Math.abs(q) < 1) { const kant = 0.6 + 0.09 * q * q; if (Math.abs(t - kant) < 0.03) e -= 0.36; else if (t > kant && t < 0.9) e += 0.1; } }
    if (Math.abs(u - m) < 0.055 && t > 0.14 && t < 0.92) e -= 0.24; const v = Math.abs(u - m); if (t < 0.56 && t > 0.1) { if (v < 0.4 && [0.21, 0.34, 0.47].some((y) => Math.abs(t - y) < 0.022)) e -= 0.17; if (Math.abs(v - 0.44) < 0.05) e -= 0.16; if (v > 0.5 && Math.abs(((t * 8 + v * 2) % 1) - 0.5) < 0.16) e -= 0.08; } S.extra = e * k.m;
  };
  const balen = () => {
    const w = k.mid > k.ax ? [k.mid * 0.9, k.mid * 1.02, k.mid, k.ax * 1.02, k.ax * 0.98, k.ax * 0.72] : [k.mid * 0.98, k.mid * 0.94, k.mid * 1.06, k.ax * 0.98, k.ax * 1.0, k.ax * 0.74]; S.del();
    { const [x, y] = T([0, -0.6]); S.klot(x, y, k.mid * 1.04, k.mid * 0.86, dr.byx, { rot: 0 }); }   // höften
    // bålens profil är platt i ändarna, så den ritas som skivor och inte som en lem
    const [x0, y0] = T(P(0, 0)), [x1, y1] = T(P(0, k.bal)), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, n = w.length - 1, m = 16, svep = l * 1.14; const prof = [];
    for (let i = 0; i <= 40; i++) { const q = Math.min(n, i / 40 * n), j = Math.min(n - 1, Math.floor(q)); prof.push(w[j] + (w[j + 1] - w[j]) * mjuk(q - j)); }
    const X0 = Math.floor(Math.min(x0, x1) - m), X1 = Math.max(x0, x1) + m, Y0 = Math.floor(Math.min(y0, y1) - m), Y1 = Math.max(y0, y1) + m;
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0, a = px * ux + py * uy; if (a < -0.5 || a > svep) continue; const t = klamp(a / svep, 0, 1), br = prof[Math.round(t * 40)] * (t > 0.93 ? Math.sqrt(Math.max(0, 1 - ((t - 0.93) / 0.07) ** 2 * 0.5)) : 1), s = (px * uy - py * ux), u = s / br * sv; if (Math.abs(u) > 1.02) continue; S.extra = 0; let R = dr.f(u, 1 - t); if (!R) { R = h; muskler(t, u); } else { if (R === 'r') R = dr.r; if (t < 0.5 && Math.abs(((t * 7 + u * 0.9 + 9) % 1) - 0.5) < 0.1 && Math.abs(u) > 0.35) S.extra = -0.12; } const nx = -s / br * uy * -1, ny = -s / br * ux, z = Math.sqrt(Math.max(0, 1 - u * u * 0.94)); S.bit(x, y, R, S.ljus(nx * 0.97, ny * 0.97, z) + S.extra + (t - 0.55) * 0.16); }
  };
  const baltet = () => { if (!dr.balte) return; S.del(true, false); lem(P(-k.mid * 0.9, 2.6), P(k.mid * 0.94, 2.6), [1.5, 1.8, 1.5], dr.balte); const [a, c] = T(P(k.mid * 0.34, 2.6)); S.del(true, false); S.klot(a, c, 2.9, 2.5, GULD, { dl: 0.12 }); };
  const halsen = () => { S.del(true, true); lem(P(0.4, k.bal - 1), [nacke[0] * 0.5 + hu[0] * 0.5, nacke[1] * 0.5 + hu[1] * 0.5], [k.h * 0.66, k.h * 0.5, k.h * 0.46], h, null, -0.12); };
  const bakom = Math.abs(pose.A[0]) > 125;
  armen(F, true); benet(M, true); balen(); benet(L, false); baltet(); if (dr.krage) { S.del(); dr.krage(S, T, P, k, vand, lem); } halsen(); if (bakom) armen(A, false);
  S.del(true, true); { const a = (hv + ro) * vand, H = huvud(look.id, mask, min, vand, a), [cx, cy] = T(hu), X = Math.round(cx) - HB / 2, Y = Math.round(cy) - HB / 2; for (let y = 0; y < HB; y++) for (let x = 0; x < HB; x++) { const c = H.d[y * HB + x]; if (c >= 0) S.punkt(X + x, Y + y, c); } }
  if (!bakom) armen(A, false); S.baka(ud, vit); return S;
}

// ---------- ut på skärmen ----------
let IM = null, IQ = null; const DUK = []; let nr = 0;
function tillDuk(look, pose, o) {
  const c = DUK[nr = (nr + 1) % 8] ||= Object.assign(document.createElement('canvas'), { width: BW, height: BH }), q = c.getContext('2d'); IM ||= new ImageData(BW, BH); IQ ||= new Uint32Array(IM.data.buffer); IQ.fill(0);
  rita(look, pose, o, (x, y, v) => { IQ[y * BW + x] = 0xff000000 | (v & 255) << 16 | (v & 0xff00) | (v >> 16) & 255; }); q.putImageData(IM, 0, 0); return c;
}
// ritar figuren med fötterna i (x, y), i bildpunkter
export function figur(g, x, y, look, pose, o = {}) { g.drawImage(tillDuk(look, pose, o), Math.round(x) - OX, Math.round(y) - OY); }
// en hel figur som stillbild, beskuren runt kroppen
export function helbild(look, pose, min = 'glad', h = 104, w = 84) { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(tillDuk(look, pose, { min }), -(OX - w / 2), -(OY - h + 4)); return c; }
export function ansikte(look, min = 'glad', vand = 1) { const b = vem(look.id), P = huvud(look.id, look.mask ?? b.mask, min, vand, 0), c = document.createElement('canvas'), n = 34; c.width = c.height = n; c.getContext('2d').drawImage(P.canvas(), -(HB - n) / 2, -(HB - n) / 2 + 1); return c; }
