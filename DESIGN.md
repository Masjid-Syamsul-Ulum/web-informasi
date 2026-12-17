# DESIGN.md: cara membuat halaman web MSU

Panduan ini untuk siapa pun yang memoles tampilan, termasuk AI. Patokan mutunya adalah **beranda** (`/`). Kalau halamanmu dibuka tepat setelah beranda dan terasa turun kelas, halaman itu belum selesai.

Contoh hidup setiap komponen ada di `/komponen`. Kodenya di `app/komponen/page.tsx` boleh langsung ditiru.

## Lima prinsip

1. **Satu layar, satu visual, satu kalimat.** Judul paling banyak enam kata, penjelasan paling banyak 25 kata. Naskah panjang tetap ada, tetapi dibuka lewat "Baca lengkap".
2. **Foto asli MSU jadi pemeran utama.** Besar, memenuhi layar, tanpa tempelan apa pun di atasnya selain judul. Bukan foto stok, bukan ilustrasi umum.
3. **Dua suasana: malam dan siang.** Malam (`night`) untuk foto, ajakan, dan footer. Siang (`cream`) untuk membaca. Perpindahannya selalu lewat `Sky`, jadi tidak pernah ada potongan warna yang keras.
4. **Gerak punya arti.** Lampu menandai pilihan, matahari menandai waktu, huruf menebal menandai sentuhan. Jangan membuat semua elemen muncul dari bawah. Gerak yang mengikuti guliran hanya memakai `transform` dan `opacity`; `clip-path`, `mask`, dan `filter` membuat HP melukis ulang terus dan tersendat.
5. **Minimalis, bukan polos.** Setiap section punya satu hal yang indah dilihat dan satu hal yang bereaksi saat disentuh.

## Susunan satu halaman

```tsx
<>
  <PhotoSection hero image={…}>               {/* malam: satu judul lg, satu kalimat */}
    <SectionHeading level={1} size="lg" title="…" titleLight="…" description="…" />
  </PhotoSection>
  <Sky to="cream" />                           {/* pagi */}
  <Section>…</Section>                         {/* siang: dua sampai empat section, satu komponen utama per section */}
  <Section>…</Section>
  <Sky to="night" />                           {/* senja */}
  <Section tone="night">…</Section>            {/* satu ajakan, boleh didahului Rail. Footer menyambung sendiri */}
</>
```

Header otomatis transparan di atas `PhotoSection hero`. Halaman pendek boleh berhenti setelah hero dan satu section.

## Pilih komponen menurut isinya

| Yang ingin disampaikan | Pakai |
|---|---|
| Membuka halaman, momen besar | `PhotoSection` |
| Pindah dari gelap ke terang atau sebaliknya | `Sky` |
| Cerita berurutan waktu | `Timeline` |
| Dokumentasi foto | `WindowGallery` |
| Orang | `Rail` berisi `PersonCard` |
| Agenda dan kajian | `EventRow` |
| Kabar | `NewsCard`, satu `featured` lalu tiga kolom |
| Daftar nama: layanan, ruang, program, divisi | `HoverList` |
| Alur berurutan | `Steps` |
| Infak | `DonationCard` |
| Ayat atau hadis | `Quote` |
| Deretan logo | `LogoStrip` |
| Aksi | `Button`, `IconButton`, `TextLink` |

Aturan pakainya tertulis di komentar atas tiap komponen. Baca dulu sebelum memakai.

- Jangan memakai komponen utama yang sama dua kali di satu halaman. Kecuali `PhotoSection`: satu `hero`, satu lagi di tengah.
- Datanya sedikit? Buat halaman pendek yang rapi: hero, satu section, ajakan. Jangan menambah isi supaya terlihat penuh.
- `Card`, `ArchFrame`, dan `Pattern` bertanda `@deprecated`. Ganti saat memoles halaman yang masih memakainya.
- Kalau tidak ada yang cocok, susun dulu dari teks besar, foto, dan ruang kosong. Komponen baru hanya kalau memang dibutuhkan, dan harus mengambil bentuk atau cahaya dari gedung MSU.

## Warna, huruf, dan cahaya

- **Latar:** `night` #04120B dan `cream` #F8F4EC. `white` dan `green` hanya sisa halaman lama.
- **Teks:** `brand-900` #005124 untuk judul di krem, putih di malam. Teks isi `text-ink/75` atau `on-dark:text-white/80`.
- **Emas** `gold-400` #F2B441 adalah cahaya: lampu, matahari, dan satu tombol utama. Jangan untuk teks di atas krem.
- **`dusk`** #150B05 untuk bayangan di atas foto, hanya di sisi yang ada teksnya.
- **Varian `on-dark:`** berlaku otomatis di dalam elemen `data-dark` (`Section tone="night"`, `PhotoSection`).
- **Huruf:** Plus Jakarta Sans. Judul selalu pasangan tebal 800 dan tipis 200 dengan warna yang sama, lewat `SectionHeading`. `size="lg"` satu kali per layar.
- Jangan menulis hex atau nilai acak di komponen. Token ada di `app/globals.css`, gaya komponen bersama di `app/ui.css`, dan yang khusus beranda di `app/home.css`.

## Foto

- Foto besar minimal lebar 1600 px. Yang lebih kecil (misalnya `images/sejarah/`, 1024 px) hanya untuk `WindowGallery` dan `Timeline`.
- Samakan warnanya: cahaya hangat, bayangan hijau tua untuk malam atau cokelat tua untuk siang.
- Foto besar yang tersedia baru lima, jadi pembuka tiap halaman sudah dibagi supaya tidak kembar:

  | Halaman | Foto pembuka |
  |---|---|
  | Sejarah | `images/msu-building.jpg` (gedung dan taman) |
  | Tentang, Layanan | `images/home/hall.jpg` (ruang utama) |
  | Program | `images/home/plaza.jpg` (plaza) |
  | Infak, Struktur | `images/home/saf.jpg` (jamaah) |
  | Kabar | `images/home/dusk.jpg` (masjid saat Maghrib) |

- `alt` menjelaskan yang terlihat di foto ("Dinding gedung dengan tulisan Syamsul 'Ulum"), bukan "Dokumentasi 1".
- Kalau fotonya belum ada, tulis kebutuhannya di PR. Jangan diganti gambar buatan AI atau foto stok.

## Tombol

Tombol adalah **jendela MSU di malam hari**. Diam: jendelanya gelap. Disentuh, difokus, atau ditekan: cahaya mengembang dari dalam jendela sampai ke badan tombol, hurufnya menebal, dan ikonnya beraksi.

- `Button` untuk aksi berlabel, `IconButton` untuk ikon saja (berupa jendela utuh), `TextLink` untuk aksi ringan di dalam atau sesudah teks. Jangan membuat tombol lain.
- **Satu `gold` per layar.** Di latar gelap pasangannya `ghost`, di latar krem pakai `primary` dan `outline`. `light` hanya untuk halaman lama.
- Beri `icon` kalau artinya pas. Tanpa `icon`, jendelanya berisi panah.
- **Cahaya hanya bergerak satu arah:** naik saat disentuh, turun saat dilepas. Jangan ada kedip, denyut, atau bagian yang hilang lalu muncul lagi.
- Sudutnya `rounded-control`, sama di semua tombol. Jangan diubah lewat `className`; pakai `className` hanya untuk jarak.

## Ikon

Ikon dari `components/icons`, tanpa library. Semuanya mengikuti satu rumus: **satu ikon, satu lampu, satu gerak**.

- **Bentuk:** bidang tebal (`solid`) bertemu garis tipis (`thin`), seperti judulnya. Sudut tegas seperti bingkai jendela MSU, bukan ujung membulat.
- **Lampu:** tepat satu bagian emas (`light`), dan artinya selalu cahaya atau pusat perhatian. Di tombol emas, lampunya otomatis putih.
- **Gerak:** sekali saat disentuh atau difokus, dan menceritakan artinya: koin masuk kotak infak, kunci berputar, saf merapat. Bukan sekadar membesar atau bergoyang. Geraknya ditulis di `app/icons.css`.
- **Pemicu:** otomatis di dalam `a`, `button`, dan `summary`. Di tempat lain, beri `data-icon-host` pada pembungkusnya.
- **Pemakaian:** di tombol yang artinya pas (`<Button icon={IconKey}>`), atau besar sebagai visual utama. Jangan menaruh ikon kecil di setiap poin, dan jangan dibungkus kotak atau lingkaran berwarna.
- **Ikon baru:** gambar di grid 24 dari benda yang nyata di masjid, beri satu `light` dan satu gerak, lalu daftarkan di `app/komponen/_components/icon-list.ts`. Cek di ukuran 18 px dan 80 px.

## Nada tulisan

Baku, tenang, dan hangat. Tulis seperti pengurus masjid yang menyambut tamu, bukan seperti iklan.

| Kurang tepat | Lebih tepat | Alasannya |
|---|---|---|
| Satu atap, banyak kebaikan. | Bersama memakmurkan masjid. | Slogan bisa dipakai siapa saja, istilah ini hidup di masjid |
| Punya acara? Di sini aja. | Ruang untuk kegiatan jamaah. | Gaya iklan dan bahasa gaul |
| Perjalanan Pendirian | Berawal dari Musholla Ashabul Kahfi. | Judul umum, bukan cerita MSU |

- Sebut hal yang nyata: nama, tempat, tahun, jam.
- Uji setiap judul: kalau bisa dipasang di web masjid lain tanpa diubah, cari yang lebih tepat.
- Boleh meringkas naskah di `content/`, tetapi jangan mengarang fakta, angka, jadwal, kutipan, atau dalil. Yang belum ada, tanyakan atau tulis di PR.
- Label tombol paling banyak tiga kata.
- Jangan memakai tanda pisah panjang (—). Rentang tahun memakai tanda hubung: 2026-2029.

## Yang membuat halaman terlihat buatan AI

Kalau salah satu ini muncul, ganti:

- Deretan card seragam, card di dalam card, kotak berlatar untuk setiap paragraf.
- Label kecil di atas judul, badge atau pill di atas foto, nomor 01 02 03 sebagai hiasan.
- Deretan angka statistik, ikon di dalam kotak di setiap poin.
- Judul generik ("Kenali Lebih Dalam", "Visi, Misi dan Fungsi") dengan paragraf di bawahnya, berulang di setiap section.
- Gradient ungu atau biru, kaca buram, blob, partikel.
- Dua section berurutan dengan susunan yang sama, atau warna latar yang berganti tiba-tiba.

## Periksa sebelum selesai

Jalankan halamannya dan lihat tangkapan layarnya, jangan hanya membaca kode. Cek di 375 px dan 1386 px, gulir dari atas sampai bawah.

- [ ] Layar pertama: foto memenuhi layar, judul terbaca, tidak ada paragraf panjang.
- [ ] Setiap layar punya satu hal yang langsung menarik mata. Kalau ada layar yang hanya teks dan kotak, susun ulang.
- [ ] Tidak ada dua section dengan susunan yang sama, dan tidak ada potongan warna yang keras.
- [ ] Semua judul enam kata atau kurang dan lolos uji "hanya milik MSU". Label tombol tiga kata atau kurang.
- [ ] Semua fakta masih ada. Memoles berarti memindahkan naskah panjang ke "Baca lengkap", bukan menghapusnya.
- [ ] Hover, tombol Tab, dan reduced motion berfungsi, dan tidak ada yang meluber ke samping.
- [ ] Dibandingkan berdampingan dengan beranda: terasa dari web yang sama.

## Beranda

Beranda punya adegan bertumpuk sendiri (`app/home.css`, kelas `scene`). Itu khusus beranda. Halaman lain memakai susunan di atas, supaya tetap cepat dibuat dan mudah dirawat.
