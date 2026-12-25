// Texterna. {0} byts mot ett värde och {0#match|matches} väljer böjning efter talet (polskan har tre former).
import { hamta, ADRESS } from './mobil.js';
export const SPRAKEN = { en: 'English', sv: 'Svenska', de: 'Deutsch', fr: 'Français', es: 'Español', it: 'Italiano', pt: 'Português', nl: 'Nederlands', da: 'Dansk', nb: 'Norsk', fi: 'Suomi', pl: 'Polski', tr: 'Türkçe', id: 'Bahasa Indonesia', ms: 'Bahasa Melayu' };
export let SPR = 'en'; let ord = {}, grund = {}, regel = new Intl.PluralRules('en'), siffror = new Intl.NumberFormat('en');
const kand = (s) => { const k = String(s || '').toLowerCase().split(/[-_]/)[0], m = { no: 'nb', nn: 'nb', in: 'id' }[k] || k; return SPRAKEN[m] ? m : null; };
export async function hamtaOrd(k) {
  k = k || [ADRESS.get('sprak'), hamta('sprak'), ...(navigator.languages || [navigator.language])].map(kand).find(Boolean) || 'en'; grund = (await import('./sprak/en.js')).default;
  try { ord = k === 'en' ? grund : (await import(`./sprak/${k}.js`)).default; SPR = k; } catch { ord = grund; SPR = 'en'; } regel = new Intl.PluralRules(SPR); siffror = new Intl.NumberFormat(SPR, { maximumFractionDigits: 0 }); document.documentElement.lang = SPR;
}
export const tal = (n) => { n = Math.round(n); return n < 1e6 ? siffror.format(n).replace(/\s/g, '\u00a0') : new Intl.NumberFormat(SPR, { maximumFractionDigits: 1 }).format(n / 1e6) + 'M'; };
const bojd = (n, s) => { const f = s.split('|'), r = regel.select(+n); return f.length > 2 ? (r === 'one' ? f[0] : r === 'few' ? f[1] : f[2]) : r === 'one' ? f[0] : f[1] ?? f[0]; }, visa = (v) => (typeof v === 'number' ? tal(v) : v ?? '');
export const t = (k, ...v) => { const s = ord[k] ?? grund[k]; return s === undefined ? k : s.replace(/\{(\d)(?:#([^{}]*))?\}/g, (_, i, f) => (f ? bojd(v[i], f) : visa(v[i]))); };
export const finns = (k) => grund[k] !== undefined;
export const tiden = (s) => { s = Math.max(0, Math.ceil(s)); if (s < 60) return t('tid.s', s); const m = Math.ceil(s / 60); return m < 60 ? t('tid.m', m) : m % 60 ? t('tid.hm', Math.floor(m / 60), m % 60) : t('tid.h', m / 60); };
