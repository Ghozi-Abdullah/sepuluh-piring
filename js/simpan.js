// Penyimpanan di peramban ini saja. Untuk tempat, yang disimpan hanya place ID, makanan, kota, dan catatan pengguna.
const NAMA = 'sepuluh-piring-v1';
const kosong = { makanan: 'pizza', kota: 'tangerang', simpan: [] };
let data = { ...kosong };
try { const d = JSON.parse(localStorage.getItem(NAMA)); if (d && typeof d === 'object') data = { ...kosong, ...d, simpan: Array.isArray(d.simpan) ? d.simpan.filter((s) => s && s.id) : [] }; } catch { /* penyimpanan dimatikan */ }
const tulis = () => { try { localStorage.setItem(NAMA, JSON.stringify(data)); } catch { /* tetap jalan tanpa penyimpanan */ } document.dispatchEvent(new CustomEvent('simpanan-berubah')); };

export const simpanan = {
  get makanan() { return data.makanan; }, get kota() { return data.kota; }, get daftar() { return data.simpan; },
  pilih(makanan, kota) { if (data.makanan === makanan && data.kota === kota) return; data.makanan = makanan; data.kota = kota; tulis(); },
  punya: (id) => data.simpan.some((s) => s.id === id),
  tambah(id, makanan, kota) { if (!this.punya(id)) { data.simpan.unshift({ id, makanan, kota, catatan: '', waktu: Date.now() }); tulis(); } },
  hapus(id) { const i = data.simpan.findIndex((s) => s.id === id); if (i < 0) return null; const [s] = data.simpan.splice(i, 1); tulis(); return { s, i }; },
  kembalikan({ s, i }) { data.simpan.splice(i, 0, s); tulis(); },
  catat(id, catatan) { const s = data.simpan.find((x) => x.id === id); if (s) { s.catatan = catatan.slice(0, 200); tulis(); } },
  kunciUji() { try { return localStorage.getItem('sepuluh-piring-kunci') || ''; } catch { return ''; } },
  pasangKunci(k) { try { if (k) localStorage.setItem('sepuluh-piring-kunci', k); else localStorage.removeItem('sepuluh-piring-kunci'); return true; } catch { return false; } },
};
