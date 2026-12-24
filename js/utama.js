import { makanan, kota, DEKAT } from './data.js';
import { simpanan } from './simpan.js';
import { bukaPemilih, siapkanDialog, tenang } from './komponen.js';
import { beranda } from './layar/beranda.js';
import { hasil } from './layar/hasil.js';
import { tersimpan } from './layar/tersimpan.js';
import { caraKerja } from './layar/cara.js';

const wadah = document.getElementById('isi'), akar = document.documentElement, sesi = { nama: new Map() }; let layar, pertama = true;

const rute = () => { const [a = '', b = ''] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/').map((x) => x.trim()); return [a, b]; };
function buat() {
  const [a, b] = rute(), alat = { sesi, ganti };
  if (a === 'tersimpan') return tersimpan(alat); if (a === 'cara-kerja') return caraKerja(alat, b);
  if (!a || a === 'menu') return Object.assign(beranda(alat), { rute: 'beranda', menu: a === 'menu' });
  return hasil(alat, a, b || simpanan.kota);
}
/** Mengganti makanan atau kota dari kalimat mana pun */
function ganti(jenis) {
  const [a, b] = rute(), diHasil = layar.rute === 'hasil', m = diHasil ? a : simpanan.makanan, k = diHasil ? b || simpanan.kota : simpanan.kota;
  bukaPemilih(jenis, jenis === 'makanan' ? m : k, (id) => {
    const mm = jenis === 'makanan' ? id : m, kk = jenis === 'kota' ? id : k; if (kk !== DEKAT) simpanan.pilih(makanan(mm).bebas ? simpanan.makanan : mm, kk);
    // Di beranda, memilih kota hanya mengubah kalimatnya. Pilihan lain langsung membuka daftar.
    if (!diHasil && jenis === 'kota' && kk !== DEKAT) gambar(true); else location.hash = `#/${mm}/${kk}`;
  });
}
const warnai = (w) => { document.querySelector('meta[name=theme-color]').content = { sambal: '#C8231C', kunyit: '#FFB71B', daun: '#14683B', bawang: '#8C1D4F' }[w] || '#FFFFFF'; if (w) akar.dataset.warna = w; else delete akar.dataset.warna; };

function gambar(diam) {
  const lama = layar, baru = buat(), arah = `${lama?.rute || ''}>${baru.rute || ''}`;
  const pasang = () => {
    lama?.lepas?.(); layar = baru; wadah.replaceChildren(...baru.isi); akar.dataset.rute = baru.rute || 'halaman'; document.title = baru.judul; warnai(baru.warna);
    document.querySelectorAll('[data-nav]').forEach((a) => { if (a.dataset.nav === rute()[0]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (!diam) scrollTo({ top: 0, behavior: 'instant' }); baru.pasang?.();
    if (baru.menu) document.getElementById('menu').scrollIntoView({ behavior: 'instant' });
  };
  const fokus = () => { if (!pertama && !diam) (baru.menu ? document.getElementById('menu') : baru.fokus)?.focus({ preventScroll: true }); pertama = false; };
  if (!document.startViewTransition || tenang() || pertama || diam || arah === '>') { pasang(); fokus(); return; }
  akar.dataset.pindah = lama?.rute && baru.rute ? 'hidangan' : 'halaman';
  const v = document.startViewTransition(pasang); v.ready.catch(() => {}); v.updateCallbackDone.then(fokus, () => {}); v.finished.catch(() => {}).finally(() => { delete akar.dataset.pindah; });
}

const hitung = () => { const n = simpanan.daftar.length, e = document.getElementById('jumlah-simpan'); e.textContent = n || ''; e.hidden = !n; };
document.addEventListener('simpanan-berubah', hitung); document.addEventListener('warna', (e) => warnai(e.detail));
document.querySelector('.lewati').addEventListener('click', (e) => { e.preventDefault(); wadah.focus(); });
addEventListener('hashchange', () => { document.getElementById('pemilih').close(); gambar(); }); siapkanDialog(); hitung();
// Menunggu huruf judul sebentar supaya kalimatnya tidak bergeser saat huruf datang
await Promise.race([Promise.all([document.fonts.load('800 1em Bricolage'), document.fonts.load('400 1em Figtree')]).catch(() => {}), new Promise((r) => setTimeout(r, 700))]);
gambar();
