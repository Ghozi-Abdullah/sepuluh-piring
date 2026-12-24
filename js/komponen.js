import { MENU, KOTA, DEKAT, slug, makanan, kota, gambar, awalBesar } from './data.js';

/** h('a.kelas', {href}, ...isi) membuat elemen tanpa innerHTML, jadi teks dari luar selalu aman. */
export function h(tag, atribut = {}, ...isi) {
  const [nama, ...kelas] = tag.split('.'), e = document.createElement(nama); if (kelas.length) e.className = kelas.join(' ');
  for (const [k, v] of Object.entries(atribut)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style' && typeof v === 'object') Object.entries(v).forEach(([a, b]) => e.style.setProperty(a, b)); else if (k === 'data') Object.assign(e.dataset, v); else if (v === true) e.setAttribute(k, ''); else e.setAttribute(k, v);
  }
  e.append(...isi.flat().filter((x) => x !== null && x !== undefined && x !== false)); return e;
}
const GARIS = {
  bintang: '<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="currentColor" stroke="none"/>',
  bawah: '<path d="M6 9.5l6 6 6-6"/>', kiri: '<path d="M14.5 5.5L8 12l6.5 6.5"/>', kanan: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>', tutup: '<path d="M6 6l12 12M18 6L6 18"/>',
  cari: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>', simpan: '<path d="M6.5 3.5h11v17L12 16.3 6.5 20.5z"/>', tersimpan: '<path d="M6.5 3.5h11v17L12 16.3 6.5 20.5z" fill="currentColor"/>',
  bagikan: '<path d="M12 15V3.5M7.8 7.3L12 3.2l4.2 4.1"/><path d="M6 11.5H4.5v9h15v-9H18"/>', dadu: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8.3" cy="8.3" r="1.5"/><circle cx="15.7" cy="8.3" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8.3" cy="15.7" r="1.5"/><circle cx="15.7" cy="15.7" r="1.5"/></g>',
  pin: '<path d="M12 21.5c4.5-5 7-8.6 7-11.8a7 7 0 10-14 0c0 3.2 2.5 6.8 7 11.8z"/><circle cx="12" cy="9.7" r="2.5"/>', jam: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.3l3.4 2"/>', sasaran: '<circle cx="12" cy="12" r="6"/><path d="M12 2.5V6M12 18v3.5M2.5 12H6M18 12h3.5"/>', hapus: '<path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14"/>',
};
export function ikon(nama) { const s = h('span.ikon', { 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GARIS[nama]}</svg>`; return s; }

export const tenang = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Gambar hidangan dengan dua ukuran. utama = gambar terbesar di layar. */
export function hidangan(m, { utama, ukuran = '(min-width:64rem) 56vw, 92vw', kecil, hias } = {}) {
  return h('img.hidangan', { src: gambar(m, kecil), srcset: kecil ? null : `${gambar(m, true)} 360w, ${gambar(m)} 900w`, sizes: kecil ? null : ukuran, width: kecil ? 360 : 900, height: kecil ? 360 : 900, alt: hias ? '' : m.alt, loading: utama ? null : 'lazy', fetchpriority: utama ? 'high' : null, decoding: utama ? null : 'async', draggable: 'false' });
}

/** Bendera kertas bertusuk gigi, ditancapkan ke makanan sebagai nomor peringkat. */
export function bendera(nomor, [x, y] = [50, 40]) {
  const e = h('div.bendera', { 'aria-hidden': 'true', style: { '--x': `${x}%`, '--y': `${y}%` } });
  e.innerHTML = '<svg viewBox="0 0 96 150"><ellipse class="bendera__bayang" cx="30" cy="146" rx="22" ry="3.2" transform="rotate(14 9 146)"/><path class="bendera__tusuk" d="M6.5 3.5Q9 0 11.5 3.5L10.3 143 9 148 7.7 143z"/><path class="bendera__kertas" d="M10.5 9C30 3 44 17 62 12c12-3.3 20-3 28-1L80 31.5 91 53c-10-2-19-2-29 .800C45 58.5 30 45 10.8 51z"/><path class="bendera__lipat" d="M10.5 9c4-1.2 7.6-1.6 11-1.5l.300 41.7c-3.6-.100-7.2.5-11 1.8z"/></svg>';
  const n = h('b', {}, String(nomor)); e.append(n);
  e.ganti = (baru) => { if (n.textContent === String(baru)) return; const tulis = () => { n.textContent = String(baru); n.classList.toggle('dua', baru > 9); }; if (tenang() || !e.animate) return tulis(); e.animate([{ translate: '0 0', opacity: 1 }, { translate: '0 -28%', opacity: 0 }], { duration: 130, easing: 'ease-in' }).finished.then(() => { tulis(); e.tancap(); }, tulis); };
  e.tancap = () => { if (tenang() || !e.animate) return; e.animate([{ translate: '8% -70%', rotate: '9deg', opacity: 0 }, { translate: '0 0', rotate: '0deg', opacity: 1, offset: .5, easing: 'ease-out' }, { rotate: '-4deg', offset: .68 }, { rotate: '2.5deg', offset: .84 }, { rotate: '0deg' }], { duration: 460, easing: 'cubic-bezier(.5,0,.9,.6)' }); };
  n.classList.toggle('dua', nomor > 9); return e;
}

/** Kalimat "10 pizza terenak di Tangerang". Dua katanya adalah tombol. */
export function kalimat(m, k, { ganti, tag = 'h1' }) {
  const isian = (teks, jenis, id) => h('button.isian', { type: 'button', 'aria-haspopup': 'dialog', 'aria-describedby': `ket-${jenis}`, data: { jenis }, onclick: () => ganti(jenis) }, h('span', { id }, teks), ikon('bawah'));
  const e = h(`${tag}.kalimat`, { tabindex: '-1' }, h('span.kalimat__baris', {}, '10 ', isian(m.nama, 'makanan', 'isi-makanan')), ' ', h('span.kalimat__baris', {}, 'terenak di '), ' ', h('span.kalimat__baris', {}, isian(k.nama, 'kota', 'isi-kota')));
  new ResizeObserver(() => paskan(e)).observe(e); document.fonts?.ready.then(() => paskan(e)); return e;
}
/** Mengecilkan nama yang terlalu panjang supaya tetap satu baris. */
export function paskan(e) {
  const lebar = e.clientWidth, kiri = e.getBoundingClientRect().left; if (!lebar) return;
  for (const b of e.querySelectorAll('.isian')) {
    b.style.removeProperty('--pas'); b.classList.remove('isian--lipat'); const r = b.getBoundingClientRect(), sisa = getComputedStyle(b.parentElement).display === 'block' ? lebar - (r.left - kiri) : lebar, pas = Math.floor(sisa / r.width * 100) / 100;
    if (pas < .62) { b.style.setProperty('--pas', '.72'); b.classList.add('isian--lipat'); } else if (pas < 1) b.style.setProperty('--pas', pas);
  }
}

/* Dialog pemilih makanan atau kota. Satu dialog dipakai bersama. */
const dialog = () => document.getElementById('pemilih');
export function bukaPemilih(jenis, sekarang, pilih) {
  const d = dialog(), masukan = h('input.cari__isi', { type: 'search', id: 'cari-isi', autocomplete: 'off', autocapitalize: 'none', enterkeyhint: 'go', placeholder: jenis === 'makanan' ? 'Ketik nama makanan' : 'Ketik nama kota', 'aria-label': jenis === 'makanan' ? 'Cari makanan' : 'Cari kota' });
  const hasil = h('div.pemilih__hasil'), status = h('p.tersembunyi', { role: 'status' }), tutup = (nilai) => { d.close(); if (nilai) pilih(nilai); };
  const piring = (m) => h('li', {}, h('button.pilih-piring', { type: 'button', 'aria-current': m.id === sekarang ? 'true' : null, onclick: () => tutup(m.id) }, hidangan(m, { kecil: true, hias: true }), h('span', {}, awalBesar(m.nama))));
  const tempat = (k) => h('li', {}, h('button.pilih-kota', { type: 'button', 'aria-current': k.id === sekarang ? 'true' : null, onclick: () => tutup(k.id) }, k.nama, k.khas?.length ? h('small', {}, `Khas: ${k.khas.map((x) => makanan(x).nama).join(', ')}`) : null));
  let pertama = null;
  function gambarUlang() {
    const q = masukan.value.trim(), t = slug(q), cocok = (n) => slug(n).includes(t); hasil.replaceChildren(); pertama = null; let jumlah = 0;
    if (jenis === 'makanan') {
      const ada = MENU.filter((m) => !t || cocok(m.nama)); jumlah = ada.length; if (ada.length) hasil.append(h('ul.rak', {}, ada.map(piring))); if (t) pertama = ada[0]?.id || t;
      if (t && !ada.some((m) => m.id === t)) hasil.append(h('button.pilih-bebas', { type: 'button', onclick: () => tutup(t) }, ikon('cari'), h('span', {}, `Cari “${q}”`)));
    } else {
      if (!t) hasil.append(h('button.pilih-bebas', { type: 'button', onclick: () => tutup(DEKAT) }, ikon('sasaran'), h('span', {}, 'Pakai lokasi saya')));
      KOTA.forEach(([wilayah, isi], i) => { const ada = isi.map(([n]) => kota(slug(n))).filter((k) => !t || cocok(k.nama)); if (!ada.length) return; jumlah += ada.length; pertama ??= t ? ada[0].id : null; hasil.append(h('section', { 'aria-labelledby': `w-${i}` }, h('h3.pemilih__wilayah', { id: `w-${i}` }, wilayah), h('ul.kota', {}, ada.map(tempat)))); });
      if (t && !KOTA.some(([, isi]) => isi.some(([n]) => slug(n) === t))) hasil.append(h('button.pilih-bebas', { type: 'button', onclick: () => tutup(t) }, ikon('cari'), h('span', {}, `Cari di “${q}”`)));
      pertama ??= t || null;
    }
    status.textContent = t ? `${jumlah} pilihan cocok` : '';
  }
  masukan.addEventListener('input', gambarUlang);
  d.replaceChildren(h('form.pemilih__isi', { method: 'dialog', onsubmit: (e) => { e.preventDefault(); if (pertama) tutup(pertama); } },
    h('div.pemilih__kepala', {}, h('h2', { id: 'pemilih-judul' }, jenis === 'makanan' ? 'Mau makan apa?' : 'Di kota mana?'), h('button.bulat', { type: 'button', 'aria-label': 'Tutup', onclick: () => tutup() }, ikon('tutup'))),
    h('div.cari', {}, ikon('cari'), masukan), status), hasil);
  gambarUlang(); d.dataset.jenis = jenis; d.showModal();
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) masukan.focus(); else d.querySelector('.bulat').focus({ focusVisible: false });
  hasil.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
}
export function siapkanDialog() {
  const d = dialog(); if ('closedBy' in HTMLDialogElement.prototype) return;
  d.addEventListener('click', (e) => { if (e.target !== d) return; const r = d.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) d.close(); });
}

/* Pesan singkat di bawah layar, dengan tombol urungkan bila ada */
let waktuKabar;
export function kabar(teks, aksi) {
  const k = document.getElementById('kabar'); clearTimeout(waktuKabar);
  k.replaceChildren(h('span', {}, teks), aksi ? h('button', { type: 'button', onclick: () => { aksi[1](); k.replaceChildren(); k.classList.remove('tampil'); } }, aksi[0]) : ''); k.classList.add('tampil');
  waktuKabar = setTimeout(() => { k.classList.remove('tampil'); k.replaceChildren(); }, aksi ? 7000 : 3500);
}
export async function bagikan(judul, url) {
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: judul, url }); } catch { /* dibatalkan pengguna */ } return; }
  try { await navigator.clipboard.writeText(url); kabar('Tautan disalin'); } catch { kabar('Tautan tidak bisa disalin. Salin langsung dari bilah alamat.'); }
}
