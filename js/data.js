// Menu dan kota. Warna mengikuti bahan dapur: sambal, kunyit, daun, bawang.
// bendera = titik tancap di gambar (persen dari kiri, persen dari atas).
export const MENU = [
  { id: 'pizza', nama: 'pizza', warna: 'daun', grup: ['luar'], bendera: [47, 49], alt: 'Pizza peperoni dipotong delapan, satu potong ditarik keluar dengan keju yang mulur' },
  { id: 'bakso', nama: 'bakso', warna: 'sambal', grup: ['kuah', 'mi'], bendera: [40, 40], alt: 'Semangkuk bakso dengan satu bakso urat besar, mi kuning, dan tahu' },
  { id: 'nasi-padang', nama: 'nasi Padang', warna: 'kunyit', grup: ['nasi'], bendera: [43, 42], alt: 'Nasi Padang di atas daun pisang dengan rendang, telur gulai, dan sambal hijau' },
  { id: 'sate', nama: 'sate', warna: 'bawang', grup: ['bakar'], bendera: [50, 41], alt: 'Tujuh tusuk sate dengan bumbu kacang dan lontong' },
  { id: 'ayam-geprek', nama: 'ayam geprek', warna: 'sambal', grup: ['nasi'], bendera: [61, 40], alt: 'Ayam goreng tepung dengan sambal merah, nasi, dan irisan timun' },
  { id: 'mie-ayam', nama: 'mie ayam', warna: 'daun', grup: ['mi'], bendera: [45, 40], alt: 'Mie ayam dengan ayam kecap, sawi, pangsit goreng, dan dua bakso' },
  { id: 'martabak', nama: 'martabak', warna: 'bawang', grup: ['manis'], bendera: [49, 42], alt: 'Potongan martabak manis isi cokelat dengan taburan keju' },
  { id: 'nasi-goreng', nama: 'nasi goreng', warna: 'kunyit', grup: ['nasi'], bendera: [63, 60], alt: 'Nasi goreng dengan telur ceplok, udang, kerupuk, dan timun' },
  { id: 'kopi', nama: 'kopi', warna: 'daun', grup: ['manis'], bendera: [54, 40], alt: 'Secangkir kopi susu dengan latte art berbentuk tulip' },
  { id: 'soto', nama: 'soto', warna: 'sambal', grup: ['kuah'], bendera: [44, 40], alt: 'Soto ayam berkuah kuning dengan telur, bihun, dan tomat' },
  { id: 'ramen', nama: 'ramen', warna: 'kunyit', grup: ['kuah', 'mi', 'luar'], bendera: [49, 51], alt: 'Ramen dengan irisan daging, telur setengah matang, nori, dan daun bawang' },
  { id: 'seafood', nama: 'seafood', warna: 'bawang', grup: ['bakar'], bendera: [51, 47], alt: 'Udang dan cumi saus Padang di atas daun pisang' },
  { id: 'laksa', nama: 'laksa', warna: 'daun', grup: ['kuah', 'mi'], bendera: [47, 48], alt: 'Laksa berkuah jingga dengan tahu, telur, ayam suwir, dan kelapa' },
  { id: 'burger', nama: 'burger', warna: 'sambal', grup: ['luar'], bendera: [50, 24], alt: 'Burger keju dengan selada, tomat, dan kentang goreng' },
  { id: 'ayam-bakar', nama: 'ayam bakar', warna: 'kunyit', grup: ['nasi', 'bakar'], bendera: [59, 40], alt: 'Ayam bakar kecap di atas daun pisang dengan nasi dan sambal' },
  { id: 'nasi-uduk', nama: 'nasi uduk', warna: 'bawang', grup: ['nasi'], bendera: [47, 44], alt: 'Nasi uduk dengan bawang goreng, ayam, tempe, telur, dan orek' },
  { id: 'dimsum', nama: 'dimsum', warna: 'daun', grup: ['luar'], bendera: [51, 45], alt: 'Siomay dan hakau di dalam keranjang kukus bambu' },
  { id: 'pempek', nama: 'pempek', warna: 'kunyit', grup: ['kuah'], bendera: [60, 38], alt: 'Pempek kapal selam dan lenjer dengan kuah cuko' },
  { id: 'gado-gado', nama: 'gado-gado', warna: 'sambal', grup: ['sayur'], bendera: [49, 44], alt: 'Gado-gado dengan bumbu kacang, telur, tahu, lontong, dan kerupuk' },
  { id: 'gudeg', nama: 'gudeg', warna: 'kunyit', grup: ['nasi'], bendera: [44, 42], alt: 'Gudeg dengan nasi, ayam, telur pindang, dan krecek' },
  { id: 'sushi', nama: 'sushi', warna: 'bawang', grup: ['luar'], bendera: [49, 40], alt: 'Sushi salmon dan maki di atas piring batu' },
  { id: 'bubur-ayam', nama: 'bubur ayam', warna: 'sambal', grup: ['kuah'], bendera: [47, 46], alt: 'Bubur ayam dengan cakwe, kacang kedelai, kecap, dan kerupuk' },
  { id: 'rawon', nama: 'rawon', warna: 'kunyit', grup: ['kuah'], bendera: [48, 44], alt: 'Rawon berkuah hitam dengan potongan daging, telur asin, dan taoge' },
  { id: 'steak', nama: 'steak', warna: 'daun', grup: ['luar', 'bakar'], bendera: [44, 40], alt: 'Steak dengan mentega, kentang goreng, dan brokoli' },
  { id: 'sop-iga', nama: 'sop iga', warna: 'bawang', grup: ['kuah'], bendera: [50, 42], alt: 'Sop iga berkuah bening dengan wortel, kentang, dan tomat' },
  { id: 'es-krim', nama: 'es krim', warna: 'kunyit', grup: ['manis'], bendera: [56, 44], alt: 'Tiga skup es krim stroberi, cokelat, dan vanila' },
  { id: 'donat', nama: 'donat', warna: 'sambal', grup: ['manis'], bendera: [36, 34], alt: 'Tiga donat dengan lapisan stroberi, cokelat, dan vanila' },
  { id: 'es-campur', nama: 'es campur', warna: 'daun', grup: ['manis'], bendera: [50, 38], alt: 'Es campur dengan sirup merah, alpukat, nangka, dan cincau' },
];

export const GRUP = [
  ['kuah', 'Berkuah'], ['nasi', 'Dengan nasi'], ['mi', 'Mi'], ['bakar', 'Bakaran dan laut'], ['luar', 'Dari luar negeri'], ['manis', 'Manis dan minuman'],
];

// khas = hidangan yang memang dikenal dari kota itu dan tersedia di menu
export const KOTA = [
  ['Jabodetabek', [['Tangerang', ['laksa']], ['Tangerang Selatan'], ['Jakarta', ['nasi-uduk', 'gado-gado', 'soto']], ['Jakarta Pusat'], ['Jakarta Selatan'], ['Jakarta Barat'], ['Jakarta Timur'], ['Jakarta Utara'], ['Bekasi'], ['Depok'], ['Bogor', ['laksa', 'soto']]]],
  ['Jawa lainnya', [['Bandung'], ['Cirebon'], ['Serang'], ['Cilegon'], ['Sukabumi'], ['Tasikmalaya'], ['Semarang', ['soto']], ['Solo'], ['Yogyakarta', ['gudeg']], ['Kudus', ['soto']], ['Purwokerto'], ['Tegal', ['sate']], ['Magelang'], ['Surabaya', ['rawon', 'soto']], ['Malang', ['bakso', 'rawon']], ['Kediri'], ['Madiun'], ['Lamongan', ['soto']], ['Jember'], ['Banyuwangi']]],
  ['Sumatra', [['Medan', ['soto']], ['Palembang', ['pempek']], ['Padang', ['nasi-padang', 'sate']], ['Bukittinggi'], ['Pekanbaru'], ['Batam'], ['Bandar Lampung'], ['Jambi'], ['Bengkulu'], ['Banda Aceh'], ['Pangkalpinang']]],
  ['Bali dan Nusa Tenggara', [['Denpasar'], ['Ubud'], ['Mataram'], ['Kupang']]],
  ['Kalimantan', [['Banjarmasin', ['soto']], ['Balikpapan'], ['Samarinda'], ['Pontianak'], ['Palangka Raya']]],
  ['Sulawesi, Maluku, dan Papua', [['Makassar'], ['Manado'], ['Palu'], ['Kendari'], ['Gorontalo'], ['Ambon'], ['Ternate'], ['Jayapura'], ['Sorong']]],
];

export const slug = (t) => t.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const besar = (t) => t.replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());
export const awalBesar = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export const DEKAT = 'sekitar-saya';

const petaMenu = new Map(MENU.map((m) => [m.id, m]));
const petaKota = new Map(KOTA.flatMap(([, k]) => k).map(([nama, khas = []]) => [slug(nama), { id: slug(nama), nama, khas }]));

/** Makanan dari id. Nama yang tidak ada di menu tetap bisa dicari, memakai piring kosong. */
export function makanan(id) {
  const m = petaMenu.get(id); if (m) return m;
  const nama = id.replace(/-/g, ' ').trim().slice(0, 40);
  return { id, nama, warna: 'daun', grup: [], bendera: [50, 46], alt: 'Piring kosong dengan sendok dan garpu', bebas: true };
}
export function kota(id) {
  if (id === DEKAT) return { id, nama: 'sekitar saya', khas: [], dekat: true };
  const ada = petaKota.get(id); if (ada && !ada.khas.length && id.startsWith('jakarta-')) return { ...ada, khasInduk: petaKota.get('jakarta').khas };
  return ada || { id, nama: besar(id.replace(/-/g, ' ').trim().slice(0, 40)), khas: [], bebas: true };
}
export const gambar = (m, kecil) => `assets/img/${m.bebas ? 'kosong' : m.id}${kecil ? '-k' : ''}.webp`;
/** "di Tangerang" atau "di sekitar saya" */
export const diKota = (k) => `di ${k.nama}`;
/** Tautan pencarian Google Maps yang resmi (Maps URLs), tidak memerlukan kunci. */
export const tautanMaps = (teks, id) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(teks)}${id ? `&query_place_id=${encodeURIComponent(id)}` : ''}`;
