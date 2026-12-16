## Context

Beranda adalah halaman pertama yang dilihat orang tentang MSU. Tim menyukai desain yang minimalis, kaya visual, dan banyak micro-interaction. Foto asli masjid sudah tersedia di situs WordPress lama dengan resolusi cukup.

## Goals / Non-Goals

**Goals:**

- Informasi yang paling dicari (jadwal sholat, lokasi, ruang, kajian) didapat cepat.
- Setiap adegan punya satu visual yang hanya bisa dimiliki MSU: foto, jendela, dan gedungnya sendiri.
- Tetap ringan dan mudah dirawat: tanpa library animasi.

**Non-Goals:**

- Menampilkan profil organisasi lengkap di beranda. Itu tugas `/tentang`.

## Decisions

**Cerita satu hari, dari Maghrib ke Maghrib.** Hari dalam Islam dimulai saat Maghrib, foto hero diambil saat Maghrib, dan nama Syamsul 'Ulum berarti matahari ilmu. Alur ini membuat perubahan warna latar punya alasan dan menyambungkan section tanpa potongan keras.

**Jadwal sholat sebagai data statis, bukan panggilan API.** `scripts/prayer-times.mjs` mengambil jadwal resmi Kemenag untuk Kab. Bandung sekali setahun dan menulisnya ke `content/prayer-times.ts` (sekitar 1,6 KB setelah kompresi). Selisih 2026 dan 2027 paling banyak 1 menit, jadi satu tabel aman dipakai terus. Ditolak: memanggil API dari browser (halaman bergantung pada layanan pihak ketiga) dan menghitung sendiri dengan library `adhan` (hasilnya sesekali meleset 1 menit dari jadwal resmi).

**Animasi guliran memakai CSS scroll-driven animations.** Semua adegan digerakkan `view-timeline` di `app/home.css`, tanpa JavaScript yang mendengarkan scroll. GSAP atau Motion ditolak karena menambah dependency untuk hal yang sudah bisa dilakukan browser. Browser yang belum mendukung mendapat versi diam.

**Adegan bertumpuk.** Kelas `scene` membuat tiap adegan menempel di layar dan terbuka di atas adegan sebelumnya. Lamanya diatur tiga variabel: `--enter`, `--hold`, dan `--leave`. Menambah adegan cukup memakai kelas yang sama.

**Riak air di hero memakai WebGL kecil tanpa library.** Genangan di foto beriak saat disentuh kursor. Kalau WebGL tidak ada atau reduced motion aktif, foto tampil biasa.

**CSS beranda di file terpisah.** `globals.css` hanya berisi token dan gaya bersama. Yang khusus beranda ada di `app/home.css`.

**Menu HP memakai `<dialog>`.** Fokus keyboard, tombol Escape, dan lapisan paling atas sudah diurus browser, jadi tidak perlu kode tambahan.

## Risks / Trade-offs

- Beranda cukup panjang digulir, sekitar sepuluh layar. Lamanya tiap adegan mudah dipendekkan lewat `--story` dan `--hold`.
- Foto asli dari 2022 dan 2026 sudah disesuaikan warnanya. Foto kegiatan (kajian, Ramadan, jamaah akhwat) belum ada dan akan memperkaya beranda.
- Isi yang perlu dicek pengurus sebelum rilis: jadwal kajian, kapasitas ruang, dan kalimat singkat tiap lembaga.
