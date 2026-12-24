import { MENU, makanan, kota, tautanMaps, awalBesar, diKota } from '../data.js';
import { simpanan } from '../simpan.js';
import { sepuluh, URUTAN, alasan, satuDesimal, ribuan } from '../skor.js';
import { tempatContoh } from '../contoh.js';
import { nyala, cari, lokasi } from '../google.js';
import { h, ikon, hidangan, bendera, kalimat, kabar, bagikan, tenang } from '../komponen.js';

const HARGA = ['', 'Murah', 'Sedang', 'Mahal', 'Sangat mahal'];
const GALAT = {
  kunci: ['Google menolak kunci situs ini', 'Pastikan Places API (New) dan Maps JavaScript API sudah aktif, dan alamat situs ini ada di daftar yang diizinkan.', 'Lihat langkahnya', '#/cara-kerja/data-asli'],
  kuota: ['Jatah pencarian hari ini habis', 'Situs ini dibatasi supaya tetap gratis. Jatahnya kembali besok. Sementara itu, kamu bisa mencari langsung di Google Maps.'],
  luring: ['Kamu sedang luring', 'Sambungkan internet, lalu coba lagi.'],
  muat: ['Google Maps tidak bisa dimuat', 'Pemblokir iklan atau jaringan mungkin menahannya. Matikan sebentar, lalu coba lagi.'],
  lokasi: ['Lokasimu tidak terbaca', 'Izinkan akses lokasi untuk situs ini, atau pilih kotanya sendiri.'],
  lain: ['Pencariannya gagal', 'Coba lagi sebentar lagi.'],
};

/** Panah selalu menempel pada kata terakhir supaya tidak jatuh sendirian ke baris baru. */
function namaRapi(nama) {
  const i = nama.trimEnd().lastIndexOf(' '), akhir = nama.slice(i + 1); return akhir.length > 16 ? [nama, ikon('bawah')] : [nama.slice(0, i + 1), h('span.jaga', {}, akhir, ikon('bawah'))];
}

export function hasil({ ganti, sesi }, idMakanan, idKota) {
  const m = makanan(idMakanan), k = kota(idKota), judulTeks = `${m.nama} terenak ${diKota(k)}`, atur = { urut: 'yakin', buka: false, harga: '' }; let tempat = [], hidup = true, contoh = false, posisi = null, tampil = [];
  simpanan.pilih(m.bebas ? simpanan.makanan : m.id, k.dekat ? simpanan.kota : k.id);
  const tanda = bendera(1, m.bendera), judul = kalimat(m, k, { ganti }), status = h('p.tersembunyi', { role: 'status' }), daftar = h('ol.daftar'), isi = h('div.hasil__daftar', { 'aria-busy': 'true' }), catatan = h('div');
  const pilih = (label, pilihan, ubah, tampak) => h(`label.pilih${tampak ? '.pilih--urut' : ''}`, {}, h(tampak ? 'span' : 'span.tersembunyi', {}, label), h('select', { onchange: (e) => ubah(e.target.value) }, pilihan.map(([v, n]) => h('option', { value: v }, n))), ikon('bawah'));
  const alat = h('div.alat', { role: 'group', 'aria-label': 'Atur daftar' },
    pilih('Urutkan', Object.entries(URUTAN).filter(([id]) => id !== 'dekat' || k.dekat).map(([id, [n]]) => [id, n]), (v) => { atur.urut = v; susun(true); }, true),
    pilih('Harga', [['', 'Semua harga'], ['1', 'Murah'], ['2', 'Sedang'], ['3', 'Mahal']], (v) => { atur.harga = v; susun(true); }),
    h('label.saklar', {}, h('input', { type: 'checkbox', role: 'switch', onchange: (e) => { atur.buka = e.target.checked; susun(true); } }), h('span', {}, 'Buka sekarang')),
    h('button.tombol-kecil', { type: 'button', onclick: () => bagikan(`10 ${judulTeks}`, location.href) }, ikon('bagikan'), 'Bagikan'));

  /* Satu baris daftar. Simpulnya dibuat sekali lalu dipindahkan saat urutan berubah. */
  const simpul = new Map();
  function baris(t) {
    const no = h('span.baris__no'), kenapa = h('p.rinci__alasan'), simpan = h('button.tombol-kecil', { type: 'button' });
    const segarkan = () => { const ada = simpanan.punya(t.id); simpan.replaceChildren(ikon(ada ? 'tersimpan' : 'simpan'), ada ? 'Tersimpan' : 'Simpan'); simpan.setAttribute('aria-pressed', String(ada)); };
    simpan.addEventListener('click', () => { if (simpanan.punya(t.id)) { const lama = simpanan.hapus(t.id); kabar('Dihapus dari simpanan', ['Urungkan', () => { simpanan.kembalikan(lama); segarkan(); }]); } else { simpanan.tambah(t.id, m.id, k.id); sesi.nama.set(t.id, t.nama); kabar('Disimpan'); } segarkan(); }); segarkan();
    const rinci = h('details.baris__buka', {}, h('summary', {}, no, h('span.baris__isi', {},
      h('span.baris__atas', {}, h('span.baris__nama', {}, ...namaRapi(t.nama)), h('span.baris__titik', { 'aria-hidden': 'true' }), h('span.baris__nilai', {}, satuDesimal(t.rating), ikon('bintang'), h('span.tersembunyi', {}, ' dari 5'))),
      h('span.baris__ket', {}, h('span', {}, `${ribuan(t.ulasan)} ulasan`), t.buka === null ? null : h(t.buka ? 'span.buka' : 'span.tutup', {}, t.buka ? 'Buka' : 'Tutup'), t.harga ? h('span', {}, HARGA[t.harga]) : null, t.jarak !== null ? h('span', {}, `${satuDesimal(t.jarak)} km`) : null))),
    h('div.rinci', {}, h('ul.rinci__data', {}, t.alamat ? h('li', {}, ikon('pin'), h('span', {}, t.alamat)) : null, t.jam ? h('li', {}, ikon('jam'), h('span', {}, t.jam)) : null), kenapa,
      h('div.rinci__tombol', {}, h('a.tombol.tombol--kecil', { href: t.contoh ? tautanMaps(judulTeks) : t.tautan || tautanMaps(t.nama, t.id), target: '_blank', rel: 'noopener' }, t.contoh ? 'Cari di Google Maps' : 'Buka di Google Maps'), simpan)));
    const li = h('li.baris', { data: { id: t.id } }, rinci); rinci.addEventListener('toggle', () => { if (rinci.open) tanda.ganti(tampil.findIndex((x) => x.id === t.id) + 1); });
    return { li, no, kenapa, rinci };
  }
  function pasang(baru, tengah) {
    tampil = baru; const urut = baru.map((t, i) => { let s = simpul.get(t.id); if (!s) simpul.set(t.id, s = baris(t)); s.no.textContent = i + 1; s.li.dataset.no = i + 1; s.kenapa.replaceChildren(...alasan(t, tengah).split(/(rata-rata)/).map((x) => (x === 'rata-rata' ? h('span.jaga', {}, x) : x))); return s.li; });
    [...daftar.children].forEach((li) => { if (!urut.includes(li)) li.remove(); });
    const pindah = 'moveBefore' in Element.prototype ? (li) => (li.isConnected ? daftar.moveBefore(li, null) : daftar.append(li)) : (li) => daftar.append(li); urut.forEach(pindah);
    const terbuka = tampil.findIndex((t) => simpul.get(t.id).rinci.open); tanda.ganti(terbuka < 0 ? 1 : terbuka + 1);
  }
  function susun(umumkan) {
    const { daftar: baru, tengah } = sepuluh(tempat, atur), kosong = !baru.length;
    const ubah = () => { pasang(baru, tengah); isi.replaceChildren(kosong ? kosongkan() : daftar); };
    if (umumkan && !tenang() && document.startViewTransition) { document.documentElement.dataset.pindah = 'urut'; const v = document.startViewTransition(ubah); v.ready.catch(() => {}); v.finished.catch(() => {}).finally(() => { delete document.documentElement.dataset.pindah; }); } else ubah();
    if (umumkan) status.textContent = kosong ? 'Tidak ada tempat yang cocok' : `${baru.length} tempat, diurutkan menurut ${URUTAN[atur.urut][0].toLowerCase()}`;
  }
  const kosongkan = () => (tempat.length
    ? h('div.pesan', {}, h('h2', {}, 'Tidak ada yang cocok'), h('p', {}, atur.buka ? 'Belum ada yang buka dengan pilihan ini. Matikan “Buka sekarang” atau ganti harganya.' : 'Tidak ada tempat dengan harga ini. Coba pilihan harga yang lain.'))
    : h('div.pesan', {}, h('h2', {}, `Belum ada ${m.nama} ${diKota(k)}`), h('p', {}, 'Google Maps tidak menemukan tempat yang punya rating. Coba kota terdekat atau nama makanan yang lebih umum.'), h('button.tombol.tombol--kecil', { type: 'button', onclick: () => ganti('kota') }, 'Ganti kota')));

  function gagal(e) {
    const [j, t, aksi, ke] = GALAT[e.jenis] || GALAT.lain; alat.hidden = true; catatan.replaceChildren(); isi.setAttribute('aria-busy', 'false');
    isi.replaceChildren(h('div.pesan', { role: 'alert' }, h('h2', {}, j), h('p', {}, t), h('div.rinci__tombol', {}, aksi ? h('a.tombol.tombol--kecil', { href: ke }, aksi) : h('button.tombol.tombol--kecil', { type: 'button', onclick: e.jenis === 'lokasi' ? () => ganti('kota') : muat }, e.jenis === 'lokasi' ? 'Pilih kota' : 'Coba lagi'), h('a.tombol-kecil', { href: tautanMaps(k.dekat ? `${m.nama} terdekat` : judulTeks), target: '_blank', rel: 'noopener' }, 'Cari di Google Maps')), e.message && e.message !== e.jenis ? h('details.pesan__teknis', {}, h('summary', {}, 'Pesan teknis'), h('code', {}, e.message)) : null));
  }
  async function muat() {
    contoh = !nyala(); catatan.replaceChildren(contoh ? h('div.catatan', {}, h('p', {}, h('strong', {}, 'Ini daftar contoh.'), ' Nama tempat dan ratingnya dikarang untuk menunjukkan cara kerjanya.'), h('p', {}, h('a.tautan', { href: tautanMaps(judulTeks), target: '_blank', rel: 'noopener' }, 'Buka Google Maps'), h('a.tautan', { href: '#/cara-kerja/data-asli' }, 'Pasang data asli')))
      : h('p.sumber', {}, 'Data dari ', h('span.gmaps', { translate: 'no' }, 'Google Maps')));
    alat.hidden = false; isi.setAttribute('aria-busy', 'true'); isi.replaceChildren(h('ol.daftar.daftar--tunggu', { 'aria-hidden': 'true' }, Array.from({ length: 10 }, (_, i) => h('li.baris', {}, h('span.baris__no', {}, String(i + 1)), h('span.baris__titik'))))); status.textContent = `Mencari ${judulTeks}`;
    try {
      if (k.dekat && !posisi && !contoh) posisi = await lokasi();
      if (!contoh) tempat = await cari(m, k, posisi); else { await new Promise((r) => setTimeout(r, tenang() ? 0 : 420)); tempat = tempatContoh(m, k); }
      if (!hidup) return; isi.setAttribute('aria-busy', 'false');
      susun(false); const satu = tampil[0] && simpul.get(tampil[0].id).rinci; if (satu) satu.open = true; if (!tenang()) daftar.classList.add('daftar--baru'); setTimeout(() => daftar.classList.remove('daftar--baru'), 1600);
      status.textContent = tampil.length ? `${tampil.length} tempat ditemukan` : 'Tidak ada tempat ditemukan';
    } catch (e) { if (hidup) gagal(e); }
  }
  const ditolak = () => hidup && gagal({ jenis: 'kunci', message: 'gm_authFailure' });
  const i = MENU.findIndex((x) => x.id === m.id), lain = Array.from({ length: 6 }, (_, n) => MENU[(i + 1 + n + MENU.length) % MENU.length]);
  const halaman = h('div.hasil', { data: { warna: m.warna } },
    h('div.hasil__panggung', { 'aria-hidden': 'true' }, h('div.hasil__meja', {}, hidangan(m, { utama: true, hias: true, ukuran: '(min-width:64rem) 48vw, 74vw' }), tanda)),
    h('header.hasil__kepala', {}, h('div', {}, judul)),
    h('div.hasil__isi', {}, catatan, alat, status, isi, h('section.lanjut', { 'aria-labelledby': 'judul-lanjut' }, h('h2', { id: 'judul-lanjut' }, k.dekat ? 'Makanan lain di sekitar kamu' : `Makanan lain di ${k.nama}`), h('ul.rak', {}, lain.map((x) => h('li', {}, h('a.sajian', { href: `#/${x.id}/${k.id}` }, hidangan(x, { kecil: true, hias: true }), h('span', {}, awalBesar(x.nama)))))))));
  return { isi: [halaman], judul: `10 ${judulTeks} | Sepuluh Piring`, warna: m.warna, rute: 'hasil', fokus: judul, pasang() { document.addEventListener('kunci-ditolak', ditolak); muat(); tanda.tancap(); }, lepas() { hidup = false; document.removeEventListener('kunci-ditolak', ditolak); } };
}
