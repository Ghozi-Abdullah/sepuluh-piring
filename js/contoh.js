// Data contoh untuk memperlihatkan cara kerja situs tanpa kunci Google.
// Nama, alamat, rating, dan jumlah ulasannya dikarang. Semua nama memakai kata "Contoh".
import { awalBesar, diKota } from './data.js';

const REMPAH = ['Kemangi', 'Serai', 'Lengkuas', 'Pandan', 'Kencur', 'Ketumbar', 'Cengkih', 'Jahe', 'Daun Salam', 'Kunyit', 'Andaliman', 'Kapulaga', 'Kayu Manis', 'Jintan', 'Kemiri', 'Pala', 'Lada', 'Wijen'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function acak(benih) { // mulberry32 dari teks, supaya daftar yang sama selalu muncul sama
  let h = 1779033703; for (const c of benih) h = Math.imul(h ^ c.codePointAt(0), 3432918353), h = (h << 13) | (h >>> 19);
  return () => { h |= 0; h = (h + 0x6d2b79f5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const jam = (n) => `${String(Math.floor(n) % 24).padStart(2, '0')}.${n % 1 ? '30' : '00'}`;

export function tempatContoh(m, k) {
  const r = acak(`${m.id}|${k.id}`), nama = [...REMPAH].sort(() => r() - .5), kini = new Date(), hari = kini.getDay(), pukul = kini.getHours() + kini.getMinutes() / 60;
  return nama.slice(0, 18).map((n, i) => {
    const ulasan = Math.max(4, Math.round(Math.exp(3 + r() * 5.3))), rating = Math.min(5, Math.max(3.7, Math.round((4.42 + (r() + r() + r() - 1.5) * .42 + (ulasan < 40 ? .25 * r() : 0)) * 10) / 10));
    const mulai = [7, 9, 10, 10.5, 11, 16][Math.floor(r() * 6)], lama = mulai === 16 ? 8 : 9 + Math.floor(r() * 5), selesai = mulai + lama, buka = pukul >= mulai && pukul < selesai;
    return {
      id: `contoh-${m.id}-${k.id}-${i}`, contoh: true, nama: `${awalBesar(m.nama)} Contoh ${n}`, alamat: `Jalan Contoh No. ${1 + Math.floor(r() * 98)}, ${k.dekat ? 'dekat kamu' : k.nama}`,
      rating, ulasan, harga: 1 + Math.floor(r() * 2.6), buka, jam: `${HARI[hari]}: ${jam(mulai)}–${jam(selesai)}`, jarak: k.dekat ? Math.round((.3 + r() * 6) * 10) / 10 : null,
    };
  });
}
export const judulContoh = (m, k) => `${m.nama} terenak ${diKota(k)}`;
