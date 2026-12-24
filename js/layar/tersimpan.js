import { makanan, kota, tautanMaps, awalBesar, diKota } from '../data.js';
import { simpanan } from '../simpan.js';
import { tempatContoh } from '../contoh.js';
import { nyala, ambil } from '../google.js';
import { h, ikon, hidangan, kabar } from '../komponen.js';

export function tersimpan({ sesi }) {
  const daftar = h('ul.simpanan'); let hidup = true;
  const kosong = () => h('div.kosong', {}, h('img', { src: 'assets/img/kosong-k.webp', width: 360, height: 360, alt: '' }), h('h2', {}, 'Piringnya masih kosong'), h('p', {}, 'Tekan “Simpan” pada tempat yang ingin kamu coba, nanti muncul di sini.'), h('a.tombol', { href: `#/${simpanan.makanan}/${simpanan.kota}` }, 'Cari tempat makan'));
  const isi = h('div');
  function butir(s) {
    const m = makanan(s.makanan), k = kota(s.kota), contoh = s.id.startsWith('contoh-'), nama = h('h2.simpanan__nama', {}, sesi.nama.get(s.id) || '…'), alamat = h('p.simpanan__alamat'), buka = h('a.tombol.tombol--kecil', { href: tautanMaps(`${m.nama} ${diKota(k)}`, contoh ? undefined : s.id), target: '_blank', rel: 'noopener' }, contoh ? `Cari ${m.nama} di Google Maps` : 'Buka di Google Maps');
    if (contoh) { const t = tempatContoh(m, k).find((x) => x.id === s.id); nama.textContent = t?.nama || 'Tempat contoh'; alamat.textContent = `${t?.alamat || ''} (data contoh)`; }
    else if (nyala()) ambil(s.id).then((t) => { if (!hidup) return; nama.textContent = t.nama; alamat.textContent = t.alamat; sesi.nama.set(s.id, t.nama); if (t.tautan) buka.href = t.tautan; }, () => { nama.textContent = `Tempat ${m.nama} tersimpan`; alamat.textContent = 'Nama tempat belum bisa diambil. Buka di Google Maps untuk melihatnya.'; });
    else { nama.textContent = `Tempat ${m.nama} tersimpan`; alamat.textContent = 'Nama tempat muncul lagi setelah data Google aktif.'; }
    const id = `cat-${s.id}`;
    return h('li.simpanan__butir', {}, hidangan(m, { kecil: true, hias: true }), h('div', {}, nama, alamat, h('p.simpanan__asal', {}, 'Dari daftar ', h('a.tautan', { href: `#/${m.id}/${k.id}` }, `${m.nama} ${diKota(k)}`)), h('label.simpanan__catatan', { for: id }, 'Catatan'), h('input.masukan', { id, value: s.catatan, maxlength: 200, placeholder: 'Misalnya: ajak Rani, pesan yang pedas', onchange: (e) => { simpanan.catat(s.id, e.target.value); kabar('Catatan disimpan'); } }),
      h('div.rinci__tombol', {}, buka, h('button.tombol-kecil', { type: 'button', 'aria-label': `Hapus ${nama.textContent}`, onclick: () => { const lama = simpanan.hapus(s.id); gambar(); kabar('Dihapus dari simpanan', ['Urungkan', () => { simpanan.kembalikan(lama); gambar(); }]); } }, ikon('hapus'), 'Hapus'))));
  }
  const sumber = h('p.sumber', {}, 'Nama dan alamat dari ', h('span.gmaps', { translate: 'no' }, 'Google Maps'));
  function gambar() { const d = simpanan.daftar; daftar.replaceChildren(...d.map(butir)); if (!d.length) return isi.replaceChildren(kosong()); isi.replaceChildren(daftar); if (nyala() && d.some((s) => !s.id.startsWith('contoh-'))) isi.append(sumber); }
  gambar(); const judul = h('h1.judul-halaman', { tabindex: '-1' }, 'Tempat yang ingin dicoba');
  return { isi: [h('div.wadah.halaman', {}, judul, isi)], judul: 'Tersimpan | Sepuluh Piring', fokus: judul, lepas() { hidup = false; } };
}
