// Sambungan ke Google Maps lewat Maps JavaScript API (kelas Place, Places API New).
// Hasil pencarian hanya disimpan di memori tab ini, sesuai aturan Google. Yang boleh disimpan lama hanya place ID.
import { simpanan } from './simpan.js';

const HARGA = { FREE: 1, INEXPENSIVE: 1, MODERATE: 2, EXPENSIVE: 3, VERY_EXPENSIVE: 4 };
const BIDANG = ['id', 'displayName', 'formattedAddress', 'location', 'rating', 'userRatingCount', 'priceLevel', 'googleMapsURI', 'regularOpeningHours', 'utcOffsetMinutes', 'businessStatus'];

export const kunci = () => simpanan.kunciUji() || (window.SEPULUH_PIRING?.kunciGoogle || '').trim();
export const nyala = () => !!kunci();

export class GalatGoogle extends Error { constructor(jenis, rinci) { super(rinci || jenis); this.jenis = jenis; } }

let pemuat, ditolak = false;
function muat() {
  if (pemuat) return pemuat;
  pemuat = new Promise((oke, gagal) => {
    if (window.google?.maps?.importLibrary) return oke(window.google.maps);
    const s = document.createElement('script'), q = new URLSearchParams({ key: kunci(), v: 'weekly', loading: 'async', language: 'id', region: 'ID', callback: '__petaSiap' });
    window.__petaSiap = () => oke(window.google.maps);
    // Google memanggil fungsi ini bila kunci salah atau alamat situs belum diizinkan
    window.gm_authFailure = () => { ditolak = true; gagal(new GalatGoogle('kunci', 'gm_authFailure')); document.dispatchEvent(new CustomEvent('kunci-ditolak')); };
    s.src = `https://maps.googleapis.com/maps/api/js?${q}`; s.async = true; s.onerror = () => { pemuat = null; s.remove(); gagal(new GalatGoogle(navigator.onLine ? 'muat' : 'luring')); };
    document.head.append(s);
  });
  return pemuat;
}

function terjemah(e) {
  if (e instanceof GalatGoogle) return e;
  const t = `${e?.code || ''} ${e?.message || e}`;
  if (!navigator.onLine) return new GalatGoogle('luring', t);
  if (/RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|quota|429/i.test(t)) return new GalatGoogle('kuota', t);
  if (ditolak || /PERMISSION_DENIED|REQUEST_DENIED|API key|ApiNotActivated|not been used|disabled|referer|403/i.test(t)) return new GalatGoogle('kunci', t);
  return new GalatGoogle('lain', t);
}

const km = (a, b) => { const r = Math.PI / 180, d1 = (b.lat - a.lat) * r / 2, d2 = (b.lng - a.lng) * r / 2, h = Math.sin(d1) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(d2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const koordinat = (l) => (l ? { lat: typeof l.lat === 'function' ? l.lat() : l.lat, lng: typeof l.lng === 'function' ? l.lng() : l.lng } : null);

async function rapikan(p, posisi) {
  let buka = null; try { buka = (await p.isOpen?.()) ?? null; } catch { /* sebagian tempat tidak punya jam buka */ }
  const hari = p.regularOpeningHours?.weekdayDescriptions, di = koordinat(p.location);
  return { id: p.id, nama: typeof p.displayName === 'string' ? p.displayName : p.displayName?.text || 'Tanpa nama', alamat: p.formattedAddress || '', rating: p.rating || 0, ulasan: p.userRatingCount || 0, harga: HARGA[p.priceLevel] || null, tautan: p.googleMapsURI || null, buka, jam: hari?.[(new Date().getDay() + 6) % 7] || null, tutupPermanen: p.businessStatus === 'CLOSED_PERMANENTLY', jarak: posisi && di ? Math.round(km(posisi, di) * 10) / 10 : null };
}

const ingatan = new Map(); // hanya selama tab terbuka
/** Mencari tempat. posisi dipakai untuk "sekitar saya". */
export async function cari(m, k, posisi) {
  const tanda = `${m.id}|${k.id}|${posisi ? `${posisi.lat.toFixed(2)},${posisi.lng.toFixed(2)}` : ''}`;
  if (ingatan.has(tanda)) return ingatan.get(tanda);
  try {
    const peta = await muat(), { Place } = await peta.importLibrary('places');
    const minta = { textQuery: k.dekat ? `${m.nama} terenak` : `${m.nama} terenak di ${k.nama}`, fields: BIDANG, language: 'id', region: 'id', maxResultCount: 20 };
    if (posisi) minta.locationBias = { center: posisi, radius: 5000 };
    const { places = [] } = await Place.searchByText(minta), hasil = await Promise.all(places.map((p) => rapikan(p, posisi)));
    ingatan.set(tanda, hasil); return hasil;
  } catch (e) { throw terjemah(e); }
}

/** Mengambil ulang nama tempat yang disimpan, karena namanya tidak boleh disimpan lama. */
export async function ambil(id) {
  for (const daftar of ingatan.values()) { const ada = daftar.find((t) => t.id === id); if (ada) return ada; }
  try {
    const peta = await muat(), { Place } = await peta.importLibrary('places'), p = new Place({ id, requestedLanguage: 'id', requestedRegion: 'id' });
    await p.fetchFields({ fields: ['displayName', 'formattedAddress', 'googleMapsURI'] }); return await rapikan(p);
  } catch (e) { throw terjemah(e); }
}

export function lokasi() {
  return new Promise((oke, gagal) => {
    if (!navigator.geolocation) return gagal(new GalatGoogle('lokasi', 'tidak didukung'));
    navigator.geolocation.getCurrentPosition((p) => oke({ lat: p.coords.latitude, lng: p.coords.longitude }), (e) => gagal(new GalatGoogle('lokasi', e.message)), { maximumAge: 300000, timeout: 12000 });
  });
}
