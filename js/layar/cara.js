import { skor, duaDesimal, satuDesimal, ribuan, BOBOT } from '../skor.js';
import { simpanan } from '../simpan.js';
import { nyala } from '../google.js';
import { h, bendera, kabar } from '../komponen.js';

const TENGAH = 4.4;
/* Dua piring dengan rating dan jumlah ulasan yang bisa digeser. Benderanya pindah ke pemenang. */
function timbang() {
  const jumlah = (v) => Math.round(3 * (5000 / 3) ** (v / 100)), posisi = (n) => Math.round(Math.log(n / 3) / Math.log(5000 / 3) * 100);
  const sisi = [['Warung A', 5, 3], ['Warung B', 4.7, 1200]].map(([nama, r, n], i) => {
    const s = { nama, r, n, hasil: h('output.timbang__skor'), tr: h('output'), tn: h('output'), wadah: h('div.timbang__piring', {}, h('img', { src: 'assets/img/kosong-k.webp', width: 360, height: 360, alt: '' })) };
    const geser = (label, keluaran, atribut, ubah) => h('label.geser', {}, h('span', {}, label, keluaran), h('input', { type: 'range', ...atribut, oninput: (e) => { ubah(+e.target.value, e.target); hitung(); } }));
    s.el = h('fieldset.timbang__sisi', {}, h('legend', {}, nama), s.wadah, s.hasil, geser('Rating', s.tr, { min: 3, max: 5, step: .1, value: r }, (v) => { s.r = v; }), geser('Jumlah ulasan', s.tn, { min: 0, max: 100, step: 1, value: posisi(n), 'aria-valuetext': `${ribuan(n)} ulasan` }, (v, e) => { s.n = jumlah(v); e.setAttribute('aria-valuetext', `${ribuan(s.n)} ulasan`); })); return s;
  });
  const tanda = bendera(1, [50, 46]), kata = h('p.timbang__kata', { role: 'status' }); let juara = null;
  function hitung() {
    sisi.forEach((s) => { s.skor = skor(s.r, s.n, TENGAH); s.hasil.textContent = duaDesimal(s.skor); s.tr.textContent = satuDesimal(s.r); s.tn.textContent = ribuan(s.n); });
    const j = sisi[0].skor >= sisi[1].skor ? sisi[0] : sisi[1]; if (j !== juara) { juara = j; j.wadah.append(tanda); tanda.tancap(); }
    kata.textContent = `${j.nama} di peringkat pertama dengan skor ${duaDesimal(j.skor)}.`;
  }
  hitung(); return h('div.timbang', {}, ...sisi.map((s) => s.el), kata);
}

export function caraKerja(_, bagian) {
  const judul = h('h1.judul-halaman', { tabindex: '-1' }, 'Bagaimana urutannya dibuat'), masuk = h('input.masukan', { type: 'password', id: 'kunci', autocomplete: 'off', spellcheck: 'false', placeholder: 'AIza…', value: simpanan.kunciUji() });
  const keadaan = h('p.keadaan'); const segarkan = () => { keadaan.textContent = nyala() ? (simpanan.kunciUji() ? 'Kunci uji terpasang di peramban ini. Pencarian memakai data Google Maps.' : 'Data Google Maps aktif untuk semua pengunjung.') : 'Belum ada kunci, jadi situs ini menampilkan daftar contoh.'; keadaan.classList.toggle('keadaan--nyala', nyala()); }; segarkan();
  const pasang = (v, pesan) => { if (simpanan.pasangKunci(v)) { kabar(pesan); setTimeout(() => location.reload(), 700); } else kabar('Peramban ini tidak mengizinkan penyimpanan'); };
  const langkah = (j, ...t) => h('li', {}, h('h3', {}, j), h('p', {}, ...t)), luar = (t, u) => h('a.tautan', { href: u, target: '_blank', rel: 'noopener' }, t);
  const asli = h('section.halaman__bagian', { id: 'data-asli', 'aria-labelledby': 'j-asli' }, h('h2', { id: 'j-asli', tabindex: '-1' }, 'Memasang data asli'), h('div.halaman__isi', {}, h('p', {}, 'Bagian ini untuk pemilik situs. Rating Google Maps hanya boleh diambil lewat layanan resminya, dan layanan itu memerlukan kunci atas nama pemilik.'), keadaan,
    h('ol.langkah', {},
      langkah('Buat proyek dan aktifkan penagihan', 'Buka ', luar('Google Cloud Console', 'https://console.cloud.google.com/google/maps-apis/start'), '. Google meminta kartu, tetapi 1.000 pencarian pertama tiap bulan tidak ditagih.'),
      langkah('Nyalakan dua layanan', 'Aktifkan “Maps JavaScript API” dan “Places API (New)”.'),
      langkah('Batasi kuncinya', 'Pilih “Websites”, lalu isi alamat situs ini: ', h('code', {}, `${location.origin}/*`), '. Dengan begitu kuncinya tidak bisa dipakai di tempat lain.'),
      langkah('Batasi jatah harian', 'Di menu Quotas, setel pencarian Places API (New) sekitar 30 per hari supaya tetap di bawah jatah gratis.'),
      langkah('Coba di sini, lalu pasang untuk semua orang', 'Tempel kunci di kolom di bawah untuk mencobanya di peramban ini. Setelah berhasil, salin ke berkas ', h('code', {}, 'config.js'), ' di repositori.')),
    h('form.kunci', { onsubmit: (e) => { e.preventDefault(); const v = masuk.value.trim(); if (!v) { masuk.focus(); return kabar('Tempel kuncinya dulu'); } pasang(v, 'Kunci dipasang di peramban ini'); } }, h('label', { for: 'kunci' }, 'API key Google Maps'), h('div.kunci__baris', {}, masuk, h('button.tombol.tombol--kecil', { type: 'submit' }, 'Coba kunci ini')), h('p.kunci__ket', {}, 'Kunci uji hanya disimpan di peramban ini dan dikirim ke Google, tidak ke tempat lain.'), simpanan.kunciUji() ? h('button.tombol-kecil', { type: 'button', onclick: () => pasang('', 'Kunci uji dihapus') }, 'Hapus kunci uji') : null)));
  const isi = h('div.wadah.halaman.halaman--baca', {}, judul,
    h('section.halaman__bagian', { 'aria-labelledby': 'j-adil' }, h('h2', { id: 'j-adil' }, 'Bintang lima dari tiga orang belum tentu juara'), h('div.halaman__isi', {}, h('p', {}, `Setiap tempat dianggap sudah punya ${BOBOT} ulasan dengan nilai rata-rata. Makin banyak ulasan aslinya, makin besar pengaruh rating aslinya. Geser angkanya dan lihat benderanya pindah.`), timbang(), h('p.halaman__kecil', {}, `Di contoh ini nilai rata-ratanya ${satuDesimal(TENGAH)}. Di daftar sungguhan, nilainya dihitung dari semua tempat yang ditemukan.`))),
    h('section.halaman__bagian', { 'aria-labelledby': 'j-data' }, h('h2', { id: 'j-data' }, 'Dari mana datanya'), h('div.halaman__isi', {}, h('p', {}, 'Rating, jumlah ulasan, jam buka, dan harga diambil dari Google Maps saat kamu mencari. Google hanya mengizinkan data itu ditampilkan, tidak disimpan, jadi daftarnya selalu diambil ulang.'), h('p', {}, 'Tempat yang kamu simpan dan catatannya tinggal di peramban ini. Lokasimu hanya dipakai saat kamu memilih “Pakai lokasi saya”, dan dikirim ke Google untuk mencari tempat terdekat.'), h('p', {}, 'Saat data asli aktif, pencarianmu juga tunduk pada ', luar('Ketentuan Google Maps', 'https://maps.google.com/help/terms_maps/'), ' dan ', luar('Kebijakan Privasi Google', 'https://policies.google.com/privacy'), '.'))), asli);
  return { isi: [isi], judul: 'Cara kerja | Sepuluh Piring', fokus: bagian === 'data-asli' ? asli.querySelector('h2') : judul, pasang() { if (bagian === 'data-asli') asli.scrollIntoView(); } };
}
