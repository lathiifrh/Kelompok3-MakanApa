# MakanApa?

Situs statis (HTML/CSS/JS), tanpa build step. Data (akun, stok, resep tersimpan) disimpan di localStorage browser.

## Halaman
- `index.html` landing page
- `register.html`, `login.html` akun (demo, disimpan di browser)
- `dashboard.html` stok bahan
- `resep.html`, `detail-resep.html` rekomendasi + panduan masak

## Catatan
- `CONFIG.requireAuth` di `js/common.js`: ubah ke `false` kalau halaman app ingin bisa dibuka tanpa login.
- Login/daftar hanya demo di sisi browser, belum aman untuk produksi.
