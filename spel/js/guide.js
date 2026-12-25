// Guiden. Den visar en sak i taget och väntar tills spelaren har gjort den. I arenan är resten av skärmen nedtonad och tar inte emot tryck.
import { $, el, knapp, iRuta } from './ui.js';
import { ikon } from './ikoner.js';
import { t } from './ord.js';
import { mat } from './mobil.js';
let nu = null; export const pagar = () => !!nu;
const synligt = () => { const m = nu?.mal?.(); if (!m || iRuta()) return null; const r = m.getBoundingClientRect(); return r.width > 20 && r.height > 20 && r.bottom > 0 && r.top < innerHeight ? { m, r } : null; };
// bara målet och «hoppa över» tar emot tryck, men syns inte målet släpps allt fram
for (const s of ['pointerdown', 'pointerup', 'click']) addEventListener(s, (e) => { if (!nu?.mal || !e.isTrusted && !window.__prov) return; if (e.target.closest?.('#guide .kn,#kopskydd')) return; const v = synligt(); if (v && !(nu.runt?.(v.m) || v.m).contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); if (s === 'click') nu.ram?.animate([0, -6, 5, -3, 0].map((y) => ({ transform: `translateY(${y}px)` })), 280); } }, true);
// mal: funktion som ger knappen. Utan mal är det en rad över matchen med en hand som visar rörelsen
export function visa({ id, text, mal = null, runt = null, hand = '', hoppa, fast = null }) {
  bort(); mat('guide_steg_' + id); const G = $('#guide'), rad = el('div', 'grad', el('span', '', text)), h = el('div', 'ghand ' + hand, ikon('hand', 2)), hal = mal ? el('div', 'ghal') : null, ram = mal ? el('div', 'gram') : null; G.className = mal ? 'pekar' : 'over g-' + id; G.append(...[hal, ram, rad, h, knapp(t('x.hoppa'), hoppa, 'liten ghoppa')].filter(Boolean)); nu = { id, mal, runt, ram, t0: performance.now(), rad };
  const folj = () => { if (nu?.rad !== rad) return; const gatt = performance.now() - nu.t0; G.classList.toggle('ivrig', gatt > 8000); if (gatt > 20000 && !nu.sagt) { nu.sagt = 1; if (mal && !synligt()) { mat('guide_fast_' + id); fast?.(); return; } } if (mal) { const v = synligt(); G.classList.toggle('vilar', !v); if (v) { const { m } = v, k = runt?.(m); const r = (k || m).getBoundingClientRect(), mr = v.r; if (!nu.rullat) { nu.rullat = 1; m.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); } for (const q of [hal, ram]) { q.style.left = r.x - 5 + 'px'; q.style.top = r.y - 5 + 'px'; q.style.width = r.width + 10 + 'px'; q.style.height = r.height + 10 + 'px'; } const under = r.y < innerHeight * 0.45; rad.style.top = (under ? r.bottom + 74 : r.y - rad.offsetHeight - 26) + 'px'; h.style.left = mr.x + mr.width / 2 - 20 + 'px'; h.style.top = (under ? mr.bottom + 4 : mr.bottom - 26) + 'px'; } } requestAnimationFrame(folj); }; folj();
}
export const andra = (text) => { if (nu) nu.rad.firstChild.textContent = text; };
export function bort() { nu = null; const G = $('#guide'); G.textContent = ''; G.className = ''; }
