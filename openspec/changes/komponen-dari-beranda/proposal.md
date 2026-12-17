## Why

Beranda sudah punya gaya baru, tetapi komponen bersama dan `/komponen` masih gaya lama: card seragam, badge di atas foto, dan kotak hijau berpola. Developer dan AI yang memoles halaman lain akan meniru katalog itu, sehingga hasilnya tidak nyambung dengan beranda.

## What Changes

- Gaya beranda diangkat menjadi komponen siap pakai: `PhotoSection`, `Sky`, `Timeline`, `WindowGallery`, `Rail`, `HoverList`, `MsuWindow`, dan `PersonCard`.
- Card konten dirancang ulang: `EventRow`, `NewsCard`, `DonationCard`, `Quote`, dan `Steps`.
- `Button` dirancang ulang menjadi jendela MSU yang menyala saat disentuh. Tombol bulat di menu HP, footer, dan `Rail` diganti `IconButton` berbentuk jendela.
- Ikon digambar ulang: bidang tebal bertemu garis tipis, satu cahaya emas per ikon, dan satu gerak yang menceritakan artinya. Ditambah `IconSpeaker`, `IconPrayerMat`, dan `IconWudu`. `Button` bisa memakai `icon`.
- `SectionHeading` memakai pasangan tebal dan tipis seperti beranda, dengan ukuran `lg` untuk judul utama.
- `Section` mendapat nada `night`. Gaya di latar gelap ditulis dengan varian `on-dark:`.
- `/komponen` disusun ulang sebagai contoh halaman yang mengikuti panduan, lengkap dengan kapan memakainya dan contoh kodenya.
- `DESIGN.md` ditulis ulang menjadi panduan kerja: susunan halaman, pilihan komponen, nada tulisan, ciri tampilan buatan AI, dan daftar periksa. `AGENTS.md` mendapat alur khusus tugas tampilan.
- Dihapus karena tidak dipakai halaman mana pun: `ArchCard`, `ArchRings`, `Pill`, `InfoRow`, `StaggerGrid`, `PrayerTimesCard`, `ServiceCard`, `EventCard`, `QuoteCard`, dan pola `arches`.

## Capabilities

### Modified Capabilities

- `design-system`: daftar komponen, latar, judul, card konten, ikon, dan isi katalog.

## Impact

- Memegang `components/ui/`, `components/cards/`, `components/icons/`, `app/ui.css`, `app/icons.css`, `app/globals.css`, `app/komponen/`, `DESIGN.md`, dan `AGENTS.md`.
- Beranda hanya berubah di tombol dan bentuk header-nya. Halaman Tentang, Sejarah, dan Struktur tetap berjalan; judul dan lebar isinya ikut gaya baru.
- `Card`, `ArchFrame`, dan `Pattern` ditandai `@deprecated` dan dihapus setelah halaman Tentang dipoles.
- Tidak ada dependency baru.

## Tidak dikerjakan

- Memoles halaman Tentang, Sejarah, Struktur, Program, Kabar, Layanan, dan Infak. Masing-masing menjadi PR tersendiri oleh anggota tim.
