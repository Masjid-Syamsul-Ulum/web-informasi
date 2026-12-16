## Why

Beranda yang sekarang terasa seperti profil organisasi: paragraf panjang di hero, nomor SK, lalu lebih dari 18 card teks. Pengunjung tidak langsung mendapat hal yang paling sering dicari di web masjid, yaitu jadwal sholat, lokasi, kajian, dan peminjaman ruang. Fotonya juga kecil dan terpotong, sehingga masjidnya sendiri kurang terlihat.

Arah barunya: sedikit tulisan, banyak visual, tetap informatif.

## What Changes

- Beranda menjadi satu perjalanan hari di MSU, dari Maghrib ke Maghrib, tanpa potongan keras antarsection:
  1. **Hero:** foto penuh masjid saat Maghrib, nama masjid, dan jadwal sholat hari ini dengan waktu berikutnya disorot.
  2. **Lembaga:** fasad MSU dengan tujuh jendela, satu jendela untuk satu lembaga. Lampunya mengikuti kursor, sentuhan, atau fokus keyboard.
  3. **Sejarah:** matahari terbit dari 1993 sampai 1996 sambil gedungnya berdiri.
  4. **Ruang:** masuk lewat jendela gedung ke ruang utama, daftar ruang, dan tombol pinjam.
  5. **Kajian:** plaza di sore hari dengan jam kajian sebagai cahaya di lantai.
  6. **Penutup:** "Rapatkan saf", lokasi sholat Jumat, rute, dan infak.
- Header transparan di atas foto hero lalu merapat saat digulir. Menu HP menjadi layar penuh.
- Footer diringkas menjadi satu pemandangan malam berisi logo, alamat, menu, dan kontak.
- `Button` dan `TextLink` mendapat interaksi baru. Panah di dalam lingkaran dihapus.
- Logo resmi tersedia sebagai SVG (`components/ui/Logo`) dan menjadi ikon tab browser.

## Capabilities

### New Capabilities

- `home-page`: isi, urutan, dan perilaku beranda.

### Modified Capabilities

- `site-layout`: header, menu HP, dan footer.
- `design-system`: token malam, senja, dan cahaya, serta interaksi tombol.

## Impact

- Memegang `app/page.tsx`, `app/home.css`, `app/_components/`, `content/home.ts`, dan `content/prayer-times.ts`.
- Mengubah komponen bersama: `components/layout/*`, `Button`, dan `TextLink`. Props lama tetap berlaku, jadi halaman Tentang tidak perlu diubah.
- Struktur organisasi, divisi, dan profil lengkap tidak lagi tampil di beranda. Semuanya tetap ada di `/tentang`.
- Tidak ada dependency baru.

## Tidak dikerjakan

- Isi halaman Program, Kabar, Layanan, dan Infak.
- Kabar terbaru dan agenda di beranda. Menyusul setelah ada CMS.
- Jadwal iqamah, karena datanya belum ada.
