## MODIFIED Requirements

### Requirement: Komponen dasar bersama
Repo MUST menyediakan komponen di `components/ui/` yang mewakili gaya beranda: `PhotoSection`, `Sky`, `Section`, `SectionHeading`, `Container`, `Timeline`, `WindowGallery`, `Rail`, `HoverList`, `Steps`, `MsuWindow`, `Button`, `IconButton`, `TextLink`, `Logo`, `LogoStrip`, `BuildingLine`, dan `WindowRow`. Komponen MUST menerima isi lewat props, tidak menyimpan teks konten sendiri, dan punya komentar yang menjelaskan kapan dipakai dan batasannya.

#### Scenario: Halaman memakai komponen dasar
- **WHEN** developer atau AI memoles sebuah halaman
- **THEN** halaman itu dibangun dari komponen yang ada sesuai tabel pilihan di `DESIGN.md`, bukan versi baru

#### Scenario: Komponen gaya lama
- **WHEN** developer membuka `Card`, `ArchFrame`, atau `Pattern`
- **THEN** komponen itu bertanda `@deprecated` dan menyebut penggantinya

### Requirement: Judul tebal dan tipis
`SectionHeading` MUST menampilkan judul dengan bagian tebal dan bagian tipis berwarna sama, dalam dua ukuran: `lg` untuk judul utama dan `md` untuk sisanya.

#### Scenario: Judul dua bobot
- **WHEN** `SectionHeading` diberi `title="Kajian sore"` dan `titleLight="Senin dan Kamis."`
- **THEN** "Kajian sore" tampil tebal dan "Senin dan Kamis." tampil tipis di baris berikutnya

### Requirement: Bentuk khas dari gedung MSU
Repo MUST menyediakan bentuk yang diturunkan dari gedung MSU: jendela menyala (`MsuWindow`), galeri jendela (`WindowGallery`), potret berbentuk jendela (`PersonCard`), deret atap jendela (`WindowRow`), dan garis gedung (`BuildingLine`).

#### Scenario: Gambar berbingkai jendela
- **WHEN** developer menampilkan potret orang dengan `PersonCard`
- **THEN** foto terpotong menjadi bentuk jendela gedung MSU di semua lebar layar

#### Scenario: Membuka jendela galeri
- **WHEN** pengunjung mengarahkan kursor, mengetuk, atau memilih dengan tombol panah salah satu foto di `WindowGallery`
- **THEN** jendela itu melebar dan terang, jendela lain menyempit dan meredup, dan keterangannya tampil

### Requirement: Tombol dengan micro-interaction
`Button` MUST punya varian `primary`, `outline`, `gold`, `ghost`, dan `light`, memuat jendela MSU di ujungnya, dan MUST dirender sebagai link kalau diberi `href`. `IconButton` MUST berupa jendela utuh dengan label untuk pembaca layar. Keduanya menyala saat disentuh kursor, ditekan, atau difokus, dan ukurannya MUST tidak berubah saat menyala.

#### Scenario: Tombol sebagai link
- **WHEN** `Button` diberi `href="/infak"`
- **THEN** yang dirender adalah link ke `/infak` dengan tampilan tombol

#### Scenario: Hover tombol
- **WHEN** kursor berada di atas tombol
- **THEN** cahaya mengembang satu kali dari jendela ke badan tombol tanpa berkedip, dan labelnya menebal tanpa menggeser elemen di sekitarnya

#### Scenario: Menekan di HP
- **WHEN** pengunjung menekan tombol dengan jari
- **THEN** tombol turun sedikit dan jendelanya menyala selama ditekan

#### Scenario: Reduced motion
- **WHEN** sistem pengunjung memakai pengaturan reduced motion
- **THEN** jendela langsung menyala dan tombol tidak bergerak

### Requirement: Ikon buatan sendiri
Ikon MUST diambil dari `components/icons`, tanpa library ikon. Setiap ikon memakai grid 24, gabungan bidang tebal dan garis tipis, tepat satu cahaya emas yang warnanya bisa diganti lewat `--icon-light`, dan satu gerak yang sesuai artinya.

#### Scenario: Aksen ikon di latar emas
- **WHEN** ikon dipakai di dalam `Button` emas
- **THEN** cahayanya tampil putih, sehingga tetap terlihat

#### Scenario: Menyentuh tombol berikon
- **WHEN** pengunjung mengarahkan kursor, menekan, atau memberi fokus keyboard pada tombol Infak
- **THEN** koin di ikonnya jatuh ke kotak infak satu kali

#### Scenario: Reduced motion
- **WHEN** sistem pengunjung memakai pengaturan reduced motion
- **THEN** ikon tampil diam dan tetap terbaca

### Requirement: Card konten bersama
Repo MUST menyediakan komponen konten di `components/cards/`: `EventRow`, `NewsCard`, `PersonCard`, `DonationCard`, dan `Quote`. Setiap komponen MUST menerima data lewat props yang bentuknya datar, dan punya keadaan hover serta fokus keyboard bila bisa diklik. Foto di dalamnya MUST bersih dari badge dan label.

#### Scenario: Agenda di beranda
- **WHEN** change beranda atau halaman lain menampilkan agenda
- **THEN** agenda memakai `EventRow`, bukan card agenda versi baru

#### Scenario: App yang belum siap
- **WHEN** baris `HoverList` untuk sebuah app tidak punya `href`
- **THEN** baris itu tampil redup dengan keterangan "Segera hadir" dan tidak bisa diklik

#### Scenario: Progres infak
- **WHEN** `DonationCard` diberi dana terkumpul dan target
- **THEN** cahaya mengisi jendela setinggi persentasenya, dan kedua angkanya tetap tertulis

### Requirement: Halaman katalog komponen
Halaman `/komponen` MUST menampilkan setiap komponen dengan nama, kegunaan, aturan singkat, contoh kode, dan contoh hidup, serta warna, huruf, dan ikon. Susunan halamannya MUST mengikuti `DESIGN.md`, sehingga bisa ditiru. Halaman ini MUST tidak muncul di menu dan MUST ditandai `noindex`.

#### Scenario: Review tampilan komponen
- **WHEN** tim membuka `/komponen` di link preview PR
- **THEN** seluruh komponen dan contoh susunan halamannya terlihat di satu halaman

#### Scenario: Mencari komponen
- **WHEN** developer membuka `/komponen`
- **THEN** ada daftar komponen menurut isi yang dibawa, dan tiap nama mengarah ke contohnya

#### Scenario: Tidak diindeks
- **WHEN** mesin pencari merayapi `/komponen`
- **THEN** halaman memiliki meta robots `noindex`

## ADDED Requirements

### Requirement: Dua suasana dengan langit penyambung
Halaman MUST memakai dua suasana: malam (`night`) dan siang (`cream`). Perpindahan di antara keduanya MUST lewat `Sky`, sehingga tidak ada potongan warna yang keras. Teks di latar gelap MUST otomatis berganti ke warna terang.

#### Scenario: Dari foto ke bagian membaca
- **WHEN** halaman berpindah dari `PhotoSection` ke `Section` krem
- **THEN** di antaranya ada `<Sky to="cream" />` yang berubah perlahan dari malam ke siang

#### Scenario: Judul di latar malam
- **WHEN** `SectionHeading` dipakai di dalam `<Section tone="night">`
- **THEN** judul dan penjelasannya tampil putih tanpa props tambahan

### Requirement: Header mengikuti foto pembuka
Header MUST transparan di atas setiap halaman yang dibuka dengan foto penuh, tanpa pengaturan per halaman.

#### Scenario: Halaman baru dengan foto pembuka
- **WHEN** developer membuka halaman dengan `<PhotoSection hero>`
- **THEN** header halaman itu transparan di atas foto dan menjadi bidang hijau saat digulir

## REMOVED Requirements

### Requirement: Latar section tidak kosong
**Reason**: Lima nada dan tiga pola diganti dua suasana yang disambungkan langit, supaya halaman menyatu dengan beranda.
**Migration**: Pakai `Section` (krem), `Section tone="night"`, dan `Sky` di antaranya.

### Requirement: Baris info dengan ikon
**Reason**: Kotak ikon di setiap baris adalah gaya poster lama dan tidak dipakai halaman mana pun.
**Migration**: Tulis jam, tempat, dan kontak sebagai teks, atau pakai `EventRow` untuk agenda.
