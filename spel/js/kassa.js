// Köpen i App Store. Varan delas ut och sparas i samma stund som köpet bokförs. Med ?testkop=1 låtsas proven köpa.
import { BUNDLE } from './config.js';
import { ADRESS, tillagg, mat8 } from './mobil.js';
// en = köps en gång och går att återställa. usd visas bara i webbläsaren, i appen står … tills App Store har svarat
export const VAROR = { debut: { usd: '$2.99', kr: 29, en: true }, kavaj: { usd: '$5.99', kr: 59, en: true }, legender: { usd: '$3.99', kr: 39, en: true }, bunt: { usd: '$0.99', kr: 12 }, lada: { usd: '$7.99', kr: 79 }, svit: { usd: '$11.99', kr: 119, en: true } };
const PROV = ADRESS.has('testkop'), priser = {}, SK = () => tillagg('NativePurchases'), nyckel = (s) => { const k = String(s || '').split('.').pop(); return k in VAROR ? k : null; };
let bok = { sedd: () => false, bokfor() {}, ager: () => false }, andrat = () => {}, mitt = 0; export const koppla = (b) => { bok = b; };
export const pris = (k) => priser[k]?.text || (SK() ? '…' : VAROR[k].usd), klart = (k) => !SK() || !!priser[k]; const vad = (k) => [priser[k]?.belopp ?? VAROR[k].kr, priser[k]?.valuta || 'SEK'];
export function sparar() { const hel = vad('kavaj')[0] + vad('legender')[0] + vad('lada')[0] * 600 / 900; return Math.max(0, Math.floor(100 - vad('svit')[0] / hel * 100)); }
// bokför ett kvitto en enda gång. bokfor() delar ut varan och sparar spelet innan något annat händer
function kvitto(tx) { const k = nyckel(tx?.productIdentifier), nr = String(tx?.transactionId ?? tx?.id ?? ''); if (!k || tx.revocationDate || (nr && bok.sedd(nr))) return null; bok.bokfor(k, nr); return k; }
export async function kop(k, plats) {
  const v = VAROR[k]; if (v.en && bok.ager(k)) return 'har'; mat8('kopStart', k, plats); const A = SK(); if (!A) { if (!PROV) return 'webben'; bok.bokfor(k, ''); mat8('kop', k, v.kr, 'SEK', plats); return 'klart'; } mitt++;
  try { const tx = await A.purchaseProduct({ productIdentifier: `${BUNDLE}.${k}`, productType: 'inapp', quantity: 1, isConsumable: !v.en }); if (!kvitto(tx) && !tx?.transactionId) bok.bokfor(k, ''); mat8('kop', k, ...vad(k), plats); return 'klart'; }
  catch (e) { const s = String(e?.message ?? e ?? ''); if (/cancel/i.test(s)) { mat8('kopAvbrutet', k, plats, 'avbrot'); return 'avbrutet'; } if (/pending|deferred/i.test(s)) { mat8('kopVantar', k, plats); return 'vantar'; } mat8('kopFel', k, plats, s.slice(0, 80)); return 'fel'; } finally { mitt--; }
}
export async function aterstall(tyst) { const A = SK(); if (!A) return PROV ? 0 : 'webben'; try { if (!tyst) { mat8('aterstall'); await A.restorePurchases(); } const r = await A.getPurchases({ productType: 'inapp', onlyCurrentEntitlements: true }); return (r?.purchases || []).filter((tx) => kvitto(tx)).length; } catch { return 'fel'; } }
export async function oppna(f) {
  andrat = f; const A = SK(); if (!A) return; A.addListener?.('transactionUpdated', (tx) => { const k = kvitto(tx); if (!k) return; if (!mitt) mat8('kop', k, ...vad(k), 'sent'); andrat(k); }); setTimeout(() => aterstall(true).then((n) => { if (n > 0) andrat(null); }), 3000);
  try { const r = await A.getProducts({ productIdentifiers: Object.keys(VAROR).map((k) => `${BUNDLE}.${k}`), productType: 'inapp', vantaTills: true }); for (const p of r?.products || []) { const k = nyckel(p.identifier || p.productIdentifier); if (k && p.priceString) priser[k] = { text: String(p.priceString).replace(/[\u00a0\u202f\u2009]/g, ' '), belopp: +p.price || VAROR[k].kr, valuta: p.currencyCode || 'USD' }; } andrat(null); } catch { /* priserna kommer vid nästa start */ }
}
