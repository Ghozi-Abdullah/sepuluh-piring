// Menghitung status buka dari jadwal mingguan Google. Jam pada jadwal memakai waktu setempat tempat itu.
const SEMINGGU = 10080, WIB = 420, HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const menit = (p) => p.day * 1440 + p.hour * 60 + p.minute, pukul = (p) => `${String(p.hour).padStart(2, '0')}.${String(p.minute).padStart(2, '0')}`;
const setempat = (geser, kini) => new Date(kini + (geser ?? WIB) * 60000);

/** true, false, atau null bila jadwalnya tidak diketahui */
export function bukaSekarang(jadwal, geser, kini = Date.now()) {
  if (!jadwal?.length) return null;
  const d = setempat(geser, kini), t = d.getUTCDay() * 1440 + d.getUTCHours() * 60 + d.getUTCMinutes();
  return jadwal.some(({ open, close }) => { if (!close) return true; const a = menit(open); let b = menit(close); if (b <= a) b += SEMINGGU; return (t >= a && t < b) || (t + SEMINGGU >= a && t + SEMINGGU < b); });
}
/** Misalnya "Jumat: 10.00–22.00" */
export function jamHariIni(jadwal, geser, kini = Date.now()) {
  if (!jadwal?.length) return null;
  const hari = setempat(geser, kini).getUTCDay(); if (jadwal.some((p) => !p.close)) return 'Buka 24 jam';
  const isi = jadwal.filter((p) => p.open.day === hari).map((p) => `${pukul(p.open)}–${pukul(p.close)}`); return `${HARI[hari]}: ${isi.join(', ') || 'tutup'}`;
}
