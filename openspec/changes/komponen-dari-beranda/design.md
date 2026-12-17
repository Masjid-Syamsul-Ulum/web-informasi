## Context

Tim akan memoles halaman lain secara paralel dengan bantuan AI yang berbeda-beda. AI meniru contoh yang paling dekat, jadi kualitas katalog dan komentar komponen menentukan kualitas halaman.

## Decisions

**Dua suasana dan satu penyambung.** Aturan latar dipangkas dari lima nada, tiga pola, dan empat arah pudar menjadi `night`, `cream`, dan `Sky`. Aturan sederhana lebih mudah diikuti AI daripada daftar kombinasi.

**Batasan ditulis di komentar komponen.** Batas seperti "tiga sampai enam foto" ada di atas kode komponennya, karena itu yang pasti dibaca AI saat memakai komponen. Penggantian komponen lama ditandai `@deprecated` supaya editor ikut memperingatkan.

**Tanpa library animasi.** `Timeline`, `WindowGallery`, dan `DonationCard` digerakkan CSS. Galeri memakai radio button, jadi bisa dipilih dengan sentuhan dan tombol panah tanpa JavaScript. Hanya tombol panah `Rail` yang memakai client component.

**Ikon bergerak dari pembungkusnya.** Pemicunya `:hover`, `:focus-visible`, atau `:active` pada tautan atau tombol, jadi ikon tidak butuh JavaScript dan area sentuhnya tetap besar. Library ikon animasi ditolak karena bentuknya generik dan menambah dependency.

**Header membaca `data-hero` lewat CSS.** Sebelumnya header mengecek alamat `/`. Sekarang cukup memakai `PhotoSection hero`. Next menyimpan halaman sebelumnya dengan `display: none`, jadi selektornya mengabaikan hero yang tersembunyi.

**Panduan diuji dengan AI lain.** Sebelum dibagikan, panduan dicoba oleh AI yang hanya diberi repo dan permintaan satu kalimat. Bagian yang membingungkannya diperbaiki.

## Risks / Trade-offs

- Halaman Tentang sementara memakai campuran gaya lama dan judul baru, sampai dipoles.
- Foto besar yang tersedia baru lima. Halaman lain akan membutuhkan foto kegiatan dan suasana baru dari tim media.
