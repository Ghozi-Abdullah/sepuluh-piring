# Sepuluh Piring

Pilih makanan dan kotanya, lalu lihat sepuluh tempat teratas. Contohnya: 10 pizza terenak di Tangerang.

**Situs:** https://ghozi-abdullah.github.io/sepuluh-piring/

![Sepuluh Piring](assets/img/sampul.jpg)

## Yang bisa dilakukan

- Memilih 28 makanan dan 60 kota, atau mengetik sendiri nama yang tidak ada di daftar.
- Mencari di sekitar lokasi pengguna.
- Mengurutkan menurut skor, rating, jumlah ulasan, atau jarak, dan menyaring yang sedang buka atau menurut harga.
- Menyimpan tempat yang ingin dicoba beserta catatannya, di peramban sendiri.
- Tombol "Pilihkan untukku" untuk yang bingung mau makan apa.

## Data asli dan data contoh

Tanpa kunci Google, situs ini menampilkan **daftar contoh**. Nama tempat dan ratingnya dikarang, semuanya memakai kata "Contoh", dan halamannya memberi tahu pengunjung.

Rating Google Maps hanya boleh diambil lewat layanan resminya, jadi pemilik situs perlu memasang kunci sendiri:

1. Buat proyek di [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/start) dan aktifkan penagihan. Google meminta kartu.
2. Aktifkan **Maps JavaScript API** dan **Places API (New)**.
3. Buat API key, lalu batasi:
   - Application restrictions: **Websites**, isi `https://ghozi-abdullah.github.io/*`
   - API restrictions: hanya dua layanan di atas.
4. Di menu Quotas, batasi pencarian Places API (New) sekitar **30 per hari**.
5. Coba kuncinya di halaman **Cara kerja**. Kalau berhasil, tempel di `config.js`:

   ```js
   window.SEPULUH_PIRING = {
     kunciGoogle: 'AIza...',
   };
   ```

Isi `config.js` bisa dilihat siapa saja, jadi jangan lewatkan langkah 3 dan 4.

### Biayanya

Setiap daftar yang dibuka memakai satu permintaan "Text Search Enterprise", karena situs ini meminta rating, jumlah ulasan, dan jam buka. Google memberi 1.000 permintaan gratis per bulan, lalu menagih US$35 per 1.000 (harga saat situs ini dibuat, cek [daftar harga terbaru](https://developers.google.com/maps/billing-and-pricing/pricing)). Dengan batas 30 per hari, pemakaiannya tetap di bawah jatah gratis.

### Aturan yang diikuti

- Hasil pencarian hanya disimpan di memori selama tab terbuka. Yang disimpan di peramban hanya place ID, makanan, kota, dan catatan pengguna.
- Halaman hasil mencantumkan sumbernya, Google Maps.
- Rinciannya ada di [kebijakan Places API](https://developers.google.com/maps/documentation/places/web-service/policies).

## Cara mengurutkan

Tempat dengan rating 5,0 dari 3 ulasan belum tentu lebih baik daripada 4,7 dari 1.200 ulasan. Karena itu setiap tempat dianggap sudah punya 150 ulasan dengan nilai rata-rata:

```
skor = (jumlah ulasan × rating + 150 × rata-rata) / (jumlah ulasan + 150)
```

Rata-ratanya dihitung dari semua tempat yang ditemukan pada pencarian itu. Kodenya ada di `js/skor.js`, dan bisa dicoba langsung di halaman Cara kerja.

## Isi berkas

| Berkas | Isinya |
| --- | --- |
| `config.js` | Kunci Google |
| `js/data.js` | Daftar makanan, kota, dan makanan khasnya |
| `js/skor.js` | Perhitungan skor dan pengurutan |
| `js/google.js` | Sambungan ke Google Maps |
| `js/contoh.js` | Pembuat daftar contoh |
| `js/layar/` | Halaman beranda, hasil, tersimpan, dan cara kerja |
| `assets/css/gaya.css` | Tampilan |

Situs ini HTML, CSS, dan JavaScript biasa, tanpa proses build. Untuk menjalankannya di komputer sendiri:

```
python3 -m http.server 8000
```

## Gambar dan huruf

Semua gambar hidangan adalah model 3D buatan sendiri yang dirender dengan Blender, bukan foto menu tempat mana pun. Huruf yang dipakai adalah Bricolage Grotesque dan Figtree, keduanya berlisensi SIL Open Font License.

Situs ini tidak berafiliasi dengan Google.
