# Sholeh Online — Website Starter

Website katalog toko komputer berbasis Next.js, React, Tailwind CSS, dan Lucide icons.

## Menjalankan di komputer

1. Install Node.js versi LTS dari https://nodejs.org/
2. Ekstrak file ZIP ini.
3. Buka folder project di VS Code.
4. Jalankan terminal di folder project, lalu:

```bash
npm install
npm run dev
```

5. Buka http://localhost:3000

## Sebelum dipublikasikan

- Buka `app/page.jsx`.
- Ganti `waNumber` dengan nomor WhatsApp toko, format internasional tanpa `+` atau spasi. Contoh Indonesia: `62812xxxxxxx`.
- Ganti foto contoh dengan foto produk asli.
- Isi katalog dengan nama, spesifikasi, harga, dan stok produk yang benar.
- Sesuaikan alamat, jam operasional, dan tautan media sosial bila diperlukan.

## Deploy ke Vercel

1. Buat akun di https://github.com/ lalu buat repository baru.
2. Upload seluruh isi folder project ke repository.
3. Masuk ke https://vercel.com/ dan pilih **Add New → Project**.
4. Import repository GitHub tersebut.
5. Framework akan terdeteksi sebagai Next.js. Klik **Deploy**.
6. Setelah selesai, Vercel memberikan alamat website `.vercel.app`.

## Catatan

Konten produk, nomor WhatsApp, dan gambar pada starter ini masih contoh. Pastikan menggantinya dengan informasi toko yang akurat sebelum website dipublikasikan.
