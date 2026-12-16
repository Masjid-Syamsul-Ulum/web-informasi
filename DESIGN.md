# DESIGN.md — DNA desain web MSU

Acuan visual untuk semua halaman. Contoh hidup setiap bagian ada di `/komponen`. Kalau ragu, buka halaman itu dulu.

## Karakter

Web brand untuk masjid kampus: minimalis, hangat, dan sinematik. Prinsip utamanya **sedikit bicara, banyak memperlihatkan**.

- **Satu layar, satu visual, satu kalimat.** Judul paling banyak enam kata. Kalau sebuah section butuh paragraf, kemungkinan besar isinya milik halaman lain.
- **Visualnya milik MSU.** Foto asli masjid, jendela, kanopi, dan garis gedungnya. Bukan foto stok atau ilustrasi yang bisa dipakai masjid mana saja.
- **Minimalis bukan polos.** Setiap section punya satu hal yang menarik dilihat dan satu hal yang bereaksi saat disentuh.
- **Tetap informatif.** Jam, tempat, dan tombol yang dicari pengunjung harus terbaca tanpa berpikir.
- **Tanpa potongan keras.** Warna bagian bawah sebuah section bertemu dengan warna bagian atas section berikutnya.

## Warna

| Token | Pakai untuk |
|---|---|
| `brand-900` #005124 | Identitas, judul, latar section gelap |
| `brand-700` #0F7C3F | Bagian judul tipis, aksen hijau |
| `brand-950` #00381A | Hover dan kedalaman |
| `brand-100` #E4F1E8 | Latar lembut |
| `gold-400` #F2B441 | Sorotan: tombol di latar gelap, badge, aksen ikon |
| `cream` #F8F4EC | Latar halaman |
| `night` #04120B | Latar malam: foto hero, beranda bagian gelap, footer, menu HP |
| `dusk` #150B05 | Bayangan di atas foto siang dan sore supaya teks terbaca |
| `sunlight` #FFF3D6 | Titik cahaya, misalnya matahari di jadwal sholat |
| `surface` #F4F4F4, `ink` #202020 | Netral dan teks isi |

- Hijau adalah warna utama. Emas dipakai seperlunya untuk hal yang ingin ditonjolkan.
- Jangan pakai emas untuk teks di atas putih karena kontrasnya kurang.
- Section berganti latar `white`, `cream`, dan `green` supaya halaman tidak terasa putih kosong.

## Tipografi

Plus Jakarta Sans (`next/font`). Judul memakai pasangan tebal dan tipis: 800 dan 300 di halaman dalam (komponen `SectionHeading`, props `title` + `titleLight`), 800 dan 200 di beranda (kelas `display`). Pasangan bobot ini juga dipakai untuk interaksi, misalnya nama ruang yang menebal saat disentuh. Teks isi 18 px dengan jarak baris lega.

## Nada tulisan

Baku, tenang, dan hangat. Tulis seperti pengurus masjid yang menyambut tamu, bukan seperti iklan.

- Sebut hal yang nyata: nama, tempat, jam, orang. Contoh: "Kajian sore Senin dan Kamis", "Berawal dari Musholla Ashabul Kahfi".
- Utamakan istilah yang memang hidup di masjid, misalnya "memakmurkan masjid" dan "rapatkan saf".
- Uji setiap judul: kalau bisa dipasang di web masjid mana pun tanpa diubah, cari yang lebih tepat.
- Hindari slogan berpasangan ("satu X, banyak Y"), judul tanya jawab, dan bahasa gaul.

## Foto

- Pakai foto asli MSU dan biarkan memenuhi layar. Jangan menaruh badge, label, atau bingkai di atasnya.
- Warnanya disamakan: cahaya hangat, bayangan hijau tua untuk malam atau cokelat tua untuk siang dan sore.
- Supaya teks terbaca, beri bayangan `night` atau `dusk` hanya di sisi yang ada teksnya.
- Foto beranda ada di `public/images/home/`. Foto asalnya dari galeri situs WordPress MSU.

## Bentuk khas

Semua diturunkan dari gedung MSU:

- **Jendela** (`shape-window`, `ArchFrame shape="window"`): badan tegak dengan atap runcing, meniru jendela gedung.
- **Kubah** (`ArchFrame shape="dome"`): atap setengah lingkaran.
- **Aksen** (`ArchFrame accent`): bayangan bentuk yang sama berwarna emas di belakang gambar.
- **Pola** (`Pattern`, prop `pattern` di `Section`/`Card`): `star` (bintang delapan), `roster` (dinding berlubang gedung MSU), `arches` (deret jendela kecil).
- **Garis jendela bertingkat** (`ArchRings`): dekorasi di belakang foto atau kutipan.
- **Deret jendela** (`WindowRow`): tepi atas section, dipakai di footer.
- **Garis gedung** (`BuildingLine`): ilustrasi fasad dari Figma, untuk footer, menu HP, dan adegan sejarah.
- **Kanopi plaza** (`shapes/canopy.svg`): rangka baja melengkung di depan masjid, dipakai sebagai atap di section lembaga.
- **Logo** (`Logo`): logo resmi versi SVG. Warnanya mengikuti `text-*`.

Aset ada di `public/shapes/` dan `public/images/`.

## Beranda

Beranda bercerita tentang satu hari di MSU, dari Maghrib ke Maghrib: hero (Maghrib), lembaga (malam), sejarah (fajar), ruang (siang), kajian (sore), penutup (Maghrib lagi). Section baru di beranda perlu punya tempat di alur ini.

- Teksnya di `content/home.ts`, geraknya di `app/home.css`, komponennya di `app/_components/`.
- Adegan yang menempel di layar memakai kelas `scene`. Lamanya diatur `--enter`, `--hold`, dan `--leave`.
- Setiap adegan harus tetap terbaca tanpa animasi. Coba dengan pengaturan reduced motion.

## Latar

Jangan memakai kombinasi latar yang sama berturut-turut. Pilih dari:

- Nada `Section`: `white`, `cream`, `mint`, `green`, `gold`.
- Pola: `star`, `roster`, `arches`, atau tanpa pola.
- Arah pudar (`fade`): `bottom`, `right`, `center`, atau penuh.

Contoh urutan halaman: hero `green` + `star` pudar tengah → `white` → `cream` + `roster` pudar kanan → `mint` + `arches` pudar bawah → `white` → footer. Untuk hero, pakai foto dalam `ArchFrame` atau foto penuh dengan gradasi hijau.

## Ikon

Pakai ikon dari `components/icons`. Jangan memasang library ikon. Ikon digambar di grid 24 dengan garis 1,75 dan memiliki bagian aksen yang warnanya diatur lewat `--icon-accent` (default emas). Beberapa ikon memuat bentuk jendela MSU. Ikon baru mengikuti aturan yang sama.

## Komponen

| Komponen | Kegunaan |
|---|---|
| `Section` | Pembungkus section: `tone` white/cream/green, `pattern` |
| `SectionHeading` | Judul tebal + tipis, otomatis menyesuaikan latar gelap |
| `Button` | Varian primary, gold, outline, light, dan ghost untuk di atas foto |
| `TextLink` | Link teks dengan garis bawah yang tumbuh, `arrow` untuk menambah panah |
| `Logo` | Logo resmi, warnanya mengikuti `text-*` |
| `Card` | Card dasar: `tone` white/cream/green/gold, `pattern` |
| `ArchCard` | Card berbingkai jendela atau kubah, dengan badge |
| `Pill` | Badge berikon untuk label pendek atau label melayang |
| `InfoRow` | Baris ikon + teks untuk tanggal, jam, lokasi, dan kontak |
| `StaggerGrid` | Grid 4 kolom dengan item genap turun, supaya tidak kaku |
| `LogoStrip` | Deretan logo wajihah atau mitra, berwarna saat hover |

Card konten ada di `components/cards/`:

| Card | Kegunaan |
|---|---|
| `EventCard` | Agenda atau kajian. Tanggal di dalam jendela, jam dan lokasi |
| `NewsCard` | Kabar, dengan tab kategori berbentuk jendela. `featured` untuk kabar utama |
| `PrayerTimesCard` | Jadwal sholat dalam card beratap kubah, waktu berikutnya disorot emas |
| `DonationCard` | Program infak dengan progres dan penanda jendela |
| `ServiceCard` | App MSU di subdomain lain. Tanpa `url` tampil sebagai Segera hadir |
| `Steps` | Alur bernomor, misalnya alur peminjaman |
| `QuoteCard` | Hadis atau ayat dengan teks Arab (Amiri) |

## Layout

- Hindari deretan card yang semuanya berukuran sama. Pakai `StaggerGrid`, campur card bergambar dengan card warna, atau susun bento (satu foto besar, satu angka, satu card warna).
- Gambar boleh keluar dari grid.
- Di HP semua kembali satu kolom. Cek di 375 px.

## Interaksi

| Elemen | Hover | Tekan | Fokus keyboard |
|---|---|---|---|
| `Button` | Cahaya menyapu dari kiri ke kanan, panah berganti | Mengecil 3% | Cincin emas |
| `TextLink` | Garis bawah tumbuh dari kiri, panah bergeser | | Cincin emas |
| Menu header | Garis emas meluncur ke menu yang disentuh | | Garis emas dan cincin emas |
| Jendela lembaga | Lampu berjalan ke jendela itu, rangka atap ikut terang | Sama dengan hover | Bingkai emas |
| Nama ruang | Huruf menebal, yang lain meredup | | Sama dengan hover |
| `ArchCard`, `NewsCard` | Gambar zoom 5%, judul berganti warna | | Cincin emas |
| `EventCard` | Card terangkat, jendela tanggal menjadi emas, panah berputar | | Cincin emas |
| `ServiceCard` | Latar hijau naik dari bawah, ikon menjadi emas | | Cincin emas |

Gerak harus punya arti: lampu menandai pilihan, matahari menandai waktu, huruf yang merapat mengikuti kata "rapatkan". Interaksi kecil 200 sampai 700 ms, adegan mengikuti guliran. Semuanya dimatikan untuk pengguna yang memilih reduced motion. Jangan menambah animasi fade-up di setiap section.

## Jangan

- Gradient ungu/biru, kartu kaca, blob, partikel, atau glow tanpa sumber cahaya.
- Deretan angka statistik, badge di atas judul, dan card di dalam card.
- Teks panjang di landing page.
- Library ikon atau library UI baru tanpa change OpenSpec.
- Nilai hex di komponen. Tambah token di `app/globals.css` kalau benar-benar butuh warna baru.
