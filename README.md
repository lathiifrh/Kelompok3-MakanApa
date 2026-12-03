# MakanApa?

Situs statis (HTML/CSS/JS), tanpa build step. Data (akun, stok, resep tersimpan) disimpan di localStorage browser.

## Halaman
- `index.html` landing page
- `register.html`, `login.html` akun (demo, disimpan di browser)
- `dashboard.html` stok bahan
- `resep.html`, `detail-resep.html` rekomendasi + panduan masak

## Deploy ke Vercel
1. Push folder ini ke GitHub, lalu Vercel > Add New > Project > pilih repo.
2. Framework Preset: **Other**. Build Command & Output Directory dikosongkan. Deploy.
   (atau dari terminal: `npx vercel --prod`)

## Logo sendiri
Taruh PNG di `assets/makanapalogofull.png`. Kalau tidak ada, logo teks dipakai otomatis.

## Catatan
- `CONFIG.requireAuth` di `js/common.js`: ubah ke `false` kalau halaman app ingin bisa dibuka tanpa login.
- Login/daftar hanya demo di sisi browser, belum aman untuk produksi.
