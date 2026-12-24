// Skor adil: rating ditarik ke rata-rata sampai ulasannya cukup banyak (rata-rata Bayes).
export const BOBOT = 150;
const CADANGAN = 4.3;

export function rataRata(daftar) {
  const isi = daftar.filter((t) => t.rating > 0 && t.ulasan > 0);
  return isi.length ? isi.reduce((j, t) => j + t.rating, 0) / isi.length : CADANGAN;
}
export const skor = (rating, ulasan, tengah) => (ulasan * rating + BOBOT * tengah) / (ulasan + BOBOT);

const besarDulu = (a, b) => b - a;
export const URUTAN = {
  yakin: ['Paling meyakinkan', (a, b) => besarDulu(a.skor, b.skor) || besarDulu(a.ulasan, b.ulasan)],
  rating: ['Rating tertinggi', (a, b) => besarDulu(a.rating, b.rating) || besarDulu(a.ulasan, b.ulasan)],
  ulasan: ['Ulasan terbanyak', (a, b) => besarDulu(a.ulasan, b.ulasan)],
  dekat: ['Paling dekat', (a, b) => (a.jarak ?? 1e9) - (b.jarak ?? 1e9)],
};

/** Memberi skor, menyaring, mengurutkan, lalu mengambil sepuluh teratas. */
export function sepuluh(tempat, { urut = 'yakin', buka = false, harga = '' } = {}) {
  const dinilai = tempat.filter((t) => t.rating > 0 && t.ulasan > 0 && !t.tutupPermanen), tengah = rataRata(dinilai);
  dinilai.forEach((t) => { t.skor = skor(t.rating, t.ulasan, tengah); });
  const lolos = dinilai.filter((t) => (!buka || t.buka === true) && (!harga || (harga === '3' ? t.harga >= 3 : t.harga === +harga)));
  return { tengah, jumlah: lolos.length, daftar: lolos.sort(URUTAN[urut][1]).slice(0, 10) };
}

const angka = (n, d) => n.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
export const satuDesimal = (n) => angka(n, 1);
export const duaDesimal = (n) => angka(n, 2);
export const ribuan = (n) => n.toLocaleString('id-ID');

/** Menjelaskan skor dengan kalimat biasa. */
export function alasan(t, tengah) {
  const geser = t.skor - t.rating, dasar = `Rating ${satuDesimal(t.rating)} dari ${ribuan(t.ulasan)} ulasan menjadi skor ${duaDesimal(t.skor)}.`;
  if (t.ulasan >= 1000) return `${dasar} Ulasannya banyak, jadi ratingnya hampir tidak bergeser.`;
  if (Math.abs(geser) < .02) return `${dasar} Ratingnya memang dekat dengan rata-rata daftar ini, ${duaDesimal(tengah)}.`;
  if (t.ulasan < 100) return `${dasar} Ulasannya masih sedikit, jadi skornya ditarik ke rata-rata daftar ini, ${duaDesimal(tengah)}.`;
  return `${dasar} Skornya sedikit ${geser < 0 ? 'turun' : 'naik'} ke arah rata-rata daftar ini, ${duaDesimal(tengah)}.`;
}
