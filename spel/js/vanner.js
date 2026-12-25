// Vännerna via spelets egen server: en sexsiffrig kod, vännens brottare som partner, veckans boss tillsammans, galatabellen och hejarop.
// Inga namn lämnar telefonen. Utan nät svarar allt {ok: false, fel: 'nat'} och spelet går vidare.
import { SERVER } from './config.js';
import { hamta, spara, glom, ADRESS } from './mobil.js';
const BAS = ADRESS.get('server') || SERVER; let profil = {};
const mig = () => { let i = hamta('jag'); if (!i) spara('jag', i = crypto.randomUUID?.() || [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('')); return i; };
export const kod = () => hamta('kod') || '', sparade = () => hamta('vanner', []), namn = (k) => (hamta('smeknamn', {})[k] || ''); export const dop = (k, n) => spara('smeknamn', { ...hamta('smeknamn', {}), [k]: String(n || '').trim().slice(0, 14) });
async function prata(vag, data) { const stopp = new AbortController(), ur = setTimeout(() => stopp.abort(), 4500); try { const r = await fetch(BAS + vag, { method: 'POST', signal: stopp.signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: mig(), ...data }) }); const j = await r.json(); return j && typeof j === 'object' ? j : { ok: false, fel: 'nat' }; } catch { return { ok: false, fel: 'nat' }; } finally { clearTimeout(ur); } }
export async function hej(p = {}) { profil = { ...profil, ...p }; let tz = 'UTC'; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* UTC */ } const j = await prata('/hej', { ...profil, tz }); if (/^\d{6}$/.test(j.kod || '')) spara('kod', j.kod); return j; }
const fraga = async (vag, data) => { let j = await prata(vag, data); if (j.fel === 'id' && (await hej()).ok) j = await prata(vag, data); return j; };
export async function lista(vecka) { const j = await fraga('/lista', { vecka }); if (j.ok) { spara('vanner', j.vanner); if (j.kod) spara('kod', j.kod); } return j; }
export async function lagg(s) { const k = String(s).replace(/\D/g, ''); return k.length !== 6 ? { ok: false, fel: 'kod' } : k === kod() ? { ok: false, fel: 'egen' } : fraga('/van', { kod: k }); }
export async function bort(k) { const j = await fraga('/bortvan', { kod: k }); if (j.ok) spara('vanner', sparade().filter((v) => v.kod !== k)); return j; }
export const heja = (k) => fraga('/heja', { kod: k }), hamtaHejor = () => fraga('/hejor', {}), poang = (vecka, p) => fraga('/poang', { vecka, poang: p }), boss = (vecka, skada, partner) => fraga('/boss', { vecka, skada, partner });
export async function radera() { const j = await prata('/radera', {}); if (j.ok) for (const k of ['jag', 'kod', 'vanner', 'smeknamn']) glom(k); return j; }
