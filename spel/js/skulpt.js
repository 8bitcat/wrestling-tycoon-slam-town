// Skulpterade bildpunkter: varje form har en rundning, ljuset uppifrån vänster väljer ton ur en ramp, främre delar kastar skugga på bakre.
const { mix, mul } = window.ARK, LX = -0.52, LY = -0.66, LZ = 0.54;
export const LJUS = [LX, LY, LZ];

// ---------- ramper: sex toner, ljuset drar mot gult och skuggan mot blåviolett ----------
const hsv = (c) => { const r = ((c >> 16) & 255) / 255, g = ((c >> 8) & 255) / 255, b = (c & 255) / 255, mx = Math.max(r, g, b), d = mx - Math.min(r, g, b); let h = 0; if (d) h = 60 * (mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4); return [h, mx ? d / mx : 0, mx]; };
const rgb = (h, s, v) => { h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); v = Math.max(0, Math.min(1, v)); const f = (n) => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))); }; return (f(5) << 16) | (f(3) << 8) | f(1); };
const mot = (h, m, d) => { const q = ((m - h + 540) % 360) - 180; return h + Math.sign(q) * Math.min(Math.abs(q), d); };
const RAMP = new Map();
export function toner(c, mork = 0.7) {
  const nyckel = c * 100 + Math.round(mork * 99); let R = RAMP.get(nyckel); if (R) return R; const [h, s, v] = hsv(c), gra = s < 0.09; R = [];
  for (const t of [1, 0.45]) R.push(rgb(gra ? 48 : mot(h, 50, 16 * t), gra ? s + 0.05 : s * (1 - 0.36 * t), v + (1 - v) * 0.5 * t)); R.push(c);
  for (const t of [0.3, 0.64, 1]) R.push(rgb(gra ? 262 : mot(h, 268, 30 * t), gra ? s + 0.2 * t : Math.min(1, s * (1 + 0.2 * t) + 0.05 * t), v * (1 - mork * t))); RAMP.set(nyckel, R); return R;
}

// ---------- duken ----------
export function Skulpt(w, h) {
  const N = w * h, ra = new Array(N).fill(null), lu = new Float32Array(N), gr = new Uint8Array(N), fx = new Int32Array(N).fill(-1), ut = new Int32Array(N); let g = 0, x0 = w, y0 = h, x1 = 0, y1 = 0; const FL = new Uint8Array(256);
  const satt = (x, y, R, l) => { if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1) return; const i = y * w + x; ra[i] = R; lu[i] = l; gr[i] = g; fx[i] = -1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
  const S = {
    w, h, extra: 0,
    borja() { for (let y = Math.max(0, y0 - 2); y <= Math.min(h - 1, y1 + 2); y++) { const a = y * w + Math.max(0, x0 - 2), b = y * w + Math.min(w - 1, x1 + 2) + 1; ra.fill(null, a, b); fx.fill(-1, a, b); gr.fill(0, a, b); } g = 0; x0 = w; y0 = h; x1 = 0; y1 = 0; return S; },
    ruta: () => [x0 - 1, y0 - 1, x1 + 1, y1 + 1],
    // ny del framför allt tidigare. linje = mörk linje mot det bakom, skugga = kastar skugga
    del(linje = true, skugga = true) { g++; FL[g] = (linje ? 1 : 0) | (skugga ? 2 : 0); return S; },
    // f(t, s, x, y) får ge en annan ramp eller null (hål), och S.extra ändrar ljuset
    lem(ax, ay, bx, by, prof, R, f = null, dl = 0) {
      const m = Math.ceil(Math.max(...prof)) + 1, dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, l = Math.sqrt(l2), n = prof.length - 1;
      for (let y = Math.floor(Math.min(ay, by) - m); y <= Math.max(ay, by) + m; y++) for (let x = Math.floor(Math.min(ax, bx) - m); x <= Math.max(ax, bx) + m; x++) {
        const px = x + 0.5 - ax, py = y + 0.5 - ay, t = Math.max(0, Math.min(1, (px * dx + py * dy) / l2)), q = t * n, i = Math.min(n - 1, Math.floor(q)), k = q - i, kk = k * k * (3 - 2 * k), r = prof[i] + (prof[i + 1] - prof[i]) * kk, ex = px - dx * t, ey = py - dy * t, d2 = ex * ex + ey * ey; if (d2 > r * r + 0.2) continue;
        const nx = ex / (r + 0.4), ny = ey / (r + 0.4); let q2 = R, e = dl; if (f) { S.extra = 0; q2 = f(t, (px * dy - py * dx) / l / r, x, y); if (q2 === null) continue; q2 ||= R; e += S.extra; } satt(x, y, q2, LX * nx + LY * ny + LZ * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)) + e);
      } return S;
    },
    klot(cx, cy, rx, ry, R, { rot = 0, dl = 0, f = null, platt = 0 } = {}) {
      const c = Math.cos(rot), s = Math.sin(rot), m = Math.ceil(Math.max(rx, ry)) + 1, k = 1 - platt;
      for (let y = Math.floor(cy - m); y <= cy + m; y++) for (let x = Math.floor(cx - m); x <= cx + m; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry, q = u * u + v * v; if (q > 1.03) continue; let R2 = R, e = dl; if (f) { S.extra = 0; R2 = f(u, v, x, y); if (R2 === null) continue; R2 ||= R; e += S.extra; } const a = u * k * 0.97, b = v * k * 0.97, nx = a * c - b * s, ny = a * s + b * c; satt(x, y, R2, LX * nx + LY * ny + LZ * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)) + e); } return S;
    },
    yta(P, R, l = 0.3, kant = 0.3) {
      let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of P) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } const inne = (px, py) => { let q = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > py) !== (P[j][1] > py) && px < (P[j][0] - P[i][0]) * (py - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) q = !q; return q; };
      for (let y = Math.floor(b); y <= d; y++) for (let x = Math.floor(a); x <= c; x++) if (inne(x + 0.5, y + 0.5)) satt(x, y, R, l + (!inne(x - 0.5, y + 0.5) || !inne(x + 0.5, y - 0.5) ? kant : !inne(x + 1.5, y + 0.5) || !inne(x + 0.5, y + 1.5) ? -kant : 0)); return S;
    },
    // en bildpunkt i bestämd färg
    punkt(x, y, c) { if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1) return; const i = y * w + x; if (!ra[i] && fx[i] < 0) gr[i] = g; fx[i] = c; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; },
    finns: (x, y) => { const i = y * w + x; return ra[i] !== null || fx[i] >= 0; },
    bit: satt, ljus: (nx, ny, nz) => LX * nx + LY * ny + LZ * nz,
    // färdiga färger till P (Int32, -1 = tomt). vit = träffblixt, kant = egen konturfärg
    baka(ud, vit = 0) {
      const X0 = Math.max(0, x0 - 1), Y0 = Math.max(0, y0 - 1), X1 = Math.min(w - 1, x1 + 1), Y1 = Math.min(h - 1, y1 + 1), W = [1, w, -1, -w];
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const i = y * w + x; if (fx[i] >= 0) { ut[i] = fx[i]; continue; } const R = ra[i]; if (!R) { ut[i] = -1; continue; }
        let l = lu[i]; for (let k = 1; k < 3; k++) { const j = i - k * w - k; if (j > 0 && (ra[j] || fx[j] >= 0) && gr[j] > gr[i] && FL[gr[j]] & 2) { l -= k === 1 ? 0.42 : 0.2; break; } }
        ut[i] = R[Math.max(0, Math.min(5, Math.floor((0.95 - l) * 3.9)))]; for (const o of W) { const j = i + o; if ((ra[j] || fx[j] >= 0) && gr[j] > gr[i] && FL[gr[j]] & 1) { ut[i] = mul(R[5], 0.72); break; } } }
      for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const i = y * w + x; let c = ut[i]; if (c < 0) for (const o of W) { const j = i + o; if (ra[j] || fx[j] >= 0) { c = mix(mul(ra[j] ? ra[j][5] : fx[j], 0.5), 0x1c1018, 0.45); break; } } if (c >= 0) ud(x, y, vit ? mix(c, 0xfff8ec, vit) : c); }
    },
  };
  return S;
}
