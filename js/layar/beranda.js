import { MENU, GRUP, makanan, kota, awalBesar } from '../data.js';
import { simpanan } from '../simpan.js';
import { h, ikon, hidangan, bendera, kalimat, paskan, tenang } from '../komponen.js';

export function beranda({ ganti }) {
  const awal = makanan(simpanan.makanan), k = kota(simpanan.kota), khas = k.khasInduk || k.khas; let kini = Math.max(0, MENU.findIndex((m) => m.id === awal.id)), abaikan = false, waktu;
  const status = h('p.tersembunyi', { role: 'status' }), judul = kalimat(MENU[kini], k, { ganti }), nama = judul.querySelector('#isi-makanan'), tanda = bendera(1, MENU[kini].bendera);
  const lihat = h('a.tombol', { href: `#/${MENU[kini].id}/${k.id}` }, 'Lihat urutannya');
  const rel = h('ul.meja__rel', { tabindex: '0', 'aria-label': 'Geser untuk mengganti makanan' }, MENU.map((m, i) => h('li.meja__piring', { data: { i } }, hidangan(m, { utama: i === kini, ukuran: '(min-width:64rem) 56vw, (orientation:landscape) 50vw, 92vw' }))));
  const piring = [...rel.children], panggung = h('section.panggung', { data: { warna: MENU[kini].warna }, 'aria-labelledby': 'isi-makanan' });
  piring.forEach((li, i) => { if (i !== kini) li.firstChild.setAttribute('fetchpriority', 'low'); });

  const tujuan = (i) => piring[i].offsetLeft - (rel.clientWidth - piring[i].offsetWidth) / 2;
  function aktif(i, umumkan) {
    const m = MENU[i]; if (i === kini && nama.textContent === m.nama) return; piring[kini].classList.remove('aktif'); kini = i; piring[i].classList.add('aktif');
    panggung.dataset.warna = m.warna; nama.textContent = m.nama; paskan(judul); lihat.href = `#/${m.id}/${k.id}`; simpanan.pilih(m.id, k.id); document.dispatchEvent(new CustomEvent('warna', { detail: m.warna }));
    tanda.style.setProperty('--x', `${m.bendera[0]}%`); tanda.style.setProperty('--y', `${m.bendera[1]}%`); tanda.tancap(); if (umumkan) status.textContent = awalBesar(m.nama);
  }
  function geser(i, umumkan = true) {
    i = (i + MENU.length) % MENU.length; if (i === kini) return; const arah = i > kini ? 1 : -1; abaikan = true; clearTimeout(waktu); piring[i].firstChild.loading = 'eager';
    if (Math.abs(i - kini) > 1) rel.scrollTo({ left: tujuan(i - arah), behavior: 'instant' });
    aktif(i, umumkan); rel.scrollTo({ left: tujuan(i), behavior: tenang() ? 'instant' : 'smooth' }); waktu = setTimeout(() => { abaikan = false; }, 750);
  }
  // Setelah digeser dengan jari, piring yang paling terlihat menjadi pilihan
  const pengamat = new IntersectionObserver((e) => { if (abaikan) return; const p = e.filter((x) => x.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (p) aktif(+p.target.dataset.i, true); }, { root: rel, threshold: .62 });
  const ukur = new ResizeObserver(() => { abaikan = true; clearTimeout(waktu); rel.scrollTo({ left: tujuan(kini), behavior: 'instant' }); waktu = setTimeout(() => { abaikan = false; }, 250); });
  rel.addEventListener('keydown', (e) => { const a = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (a) { e.preventDefault(); geser(kini + a); } });

  // "Pilihkan": hanya katanya yang berputar, warna layar tidak berkedip
  let memilih = false;
  function pilihkan() {
    if (memilih) return; let j; do j = Math.floor(Math.random() * MENU.length); while (j === kini);
    if (tenang()) return geser(j);
    memilih = true; let n = 0; const putar = () => { if (n++ < 11) { nama.textContent = MENU[(kini + 3 + n * 5) % MENU.length].nama; paskan(judul); setTimeout(putar, 45 + n * 11); } else { memilih = false; nama.textContent = MENU[kini].nama; geser(j); } }; putar();
  }

  panggung.append(
    h('div.meja', {}, rel, h('div.meja__tanda', {}, tanda)),
    h('div.panggung__isi', {}, judul, h('p.panggung__teks', {}, 'Pilih makanan dan kotanya. Sepuluh tempat teratas diurutkan dari rating dan jumlah ulasan.'), h('div.panggung__tombol', {}, lihat, h('button.tombol.tombol--garis', { type: 'button', onclick: pilihkan }, ikon('dadu'), 'Pilihkan untukku')), status),
    h('div.panggung__panah', {}, h('button.bulat', { type: 'button', 'aria-label': 'Makanan sebelumnya', onclick: () => geser(kini - 1) }, ikon('kiri')), h('button.bulat', { type: 'button', 'aria-label': 'Makanan berikutnya', onclick: () => geser(kini + 1) }, ikon('kanan'))),
  );
  piring[kini].classList.add('aktif');

  // Menu: semua hidangan, disaring menurut selera
  const saring = [['', 'Semua'], ...(khas.length ? [['khas', `Khas ${k.khasInduk ? 'Jakarta' : k.nama}`]] : []), ...GRUP], kabarMenu = h('p.tersembunyi', { role: 'status' });
  const rak = h('ul.rak.rak--besar', {}, MENU.map((m) => h('li', { data: { id: m.id } }, h('a.sajian', { href: `#/${m.id}/${k.id}` }, hidangan(m, { kecil: true, hias: true }), h('span', {}, awalBesar(m.nama))))));
  const pil = h('div.saring', { role: 'group', 'aria-label': 'Saring menu' }, saring.map(([id, n], i) => h('button.pil', { type: 'button', 'aria-pressed': String(!i), onclick: (e) => {
    pil.querySelectorAll('.pil').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); let n2 = 0;
    const ubah = () => [...rak.children].forEach((li, x) => { const m = MENU[x], lolos = !id || (id === 'khas' ? khas.includes(m.id) : m.grup.includes(id)); li.hidden = !lolos; if (lolos) n2++; });
    ubah(); kabarMenu.textContent = `${n2} makanan`;
  } }, n)));
  const menu = h('section.menu.wadah', { id: 'menu', 'aria-labelledby': 'judul-menu', tabindex: '-1' }, h('div.menu__kepala', {}, h('h2', { id: 'judul-menu' }, 'Mau makan apa hari ini?'), pil), kabarMenu, rak, h('p.menu__lain', {}, 'Tidak ada di sini? ', h('button.tautan', { type: 'button', onclick: () => ganti('makanan') }, 'Ketik sendiri nama makanannya')));

  return { isi: [panggung, menu], judul: 'Sepuluh Piring: 10 tempat makan teratas di kotamu', warna: MENU[kini].warna, fokus: judul,
    pasang() { ukur.observe(rel); piring.forEach((p) => pengamat.observe(p)); rel.scrollTo({ left: tujuan(kini), behavior: 'instant' }); tanda.tancap(); },
    lepas() { ukur.disconnect(); pengamat.disconnect(); clearTimeout(waktu); } };
}
