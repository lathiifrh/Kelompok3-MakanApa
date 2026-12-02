# MakanApa?

Aplikasi Next.js (App Router + Tailwind CSS v4) dari desain Figma **SBF HACKATHON GROUP 3**.
Tanpa API: semua data ada di `lib/data.ts` dan state hanya hidup di browser.

## Halaman

| Route | Isi |
| --- | --- |
| `/` | Landing page |
| `/masuk`, `/daftar` | Form dengan validasi sisi klien, lalu masuk ke `/stok` |
| `/stok` | Stok bahan: filter, toggle prioritas masak, hapus bahan kedaluwarsa, tambah bahan |
| `/resep` | Rekomendasi resep: pilih bahan utama, filter, pencarian (`?q=`) |
| `/resep/[slug]` | Detail resep: ubah porsi, centang bahan, panduan langkah, nutrisi |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek build produksi
```

## Deploy ke Vercel

1. Push folder ini ke repo GitHub, atau jalankan `npx vercel` dari folder ini.
2. Di Vercel: **Add New → Project**, pilih repo. Framework otomatis terdeteksi sebagai Next.js.
3. Klik **Deploy**. Tidak perlu environment variable.

## Catatan

- `public/images/kulkas.png` dipotong dari screenshot dan beresolusi rendah. Ganti dengan ekspor asli dari Figma (nama file sama).
- Foto resep belum ada. Kartu memakai gradien + emoji; ganti dengan foto asli lewat `lib/data.ts`.
- Warna di `app/globals.css` (blok `@theme`) diperkirakan dari screenshot palet. Samakan dengan hex di Figma bila perlu.
- Angka seperti "12.000+" dan "Estimasi Rp 6.500" statis, sesuai desain.
