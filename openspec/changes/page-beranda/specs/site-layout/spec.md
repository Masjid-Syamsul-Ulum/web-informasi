## MODIFIED Requirements

### Requirement: Header dengan navigasi
Setiap halaman MUST menampilkan header melayang berisi logo yang mengarah ke beranda dan menu yang diambil dari `content/navigation.ts`. Item menu yang ditandai `highlight` MUST tampil sebagai tombol emas. Halaman yang sedang dibuka MUST ditandai di menu. Di beranda, header MUST transparan di atas foto hero lalu menjadi bidang hijau saat halaman digulir; di halaman lain header selalu berupa bidang hijau.

#### Scenario: Header di desktop
- **WHEN** pengunjung membuka halaman mana pun di lebar 1280 px
- **THEN** logo dan semua item menu terlihat di header, dan menu halaman itu ditandai garis emas

#### Scenario: Menggulir beranda
- **WHEN** pengunjung menggulir beranda melewati foto hero
- **THEN** header berubah dari transparan menjadi bidang hijau yang lebih ringkas

#### Scenario: Item menu baru
- **WHEN** item baru ditambahkan ke `content/navigation.ts`
- **THEN** item itu muncul di header desktop dan menu mobile tanpa mengubah komponen header

### Requirement: Menu mobile
Di layar kecil, menu MUST disembunyikan di balik tombol yang membuka menu satu layar penuh. Menu MUST bisa dibuka dan ditutup dengan sentuhan, mouse, maupun keyboard, dan halaman di belakangnya tidak ikut bergulir.

#### Scenario: Membuka menu
- **WHEN** pengunjung di lebar 375 px menekan tombol menu
- **THEN** daftar menu memenuhi layar dan fokus keyboard pindah ke dalam menu

#### Scenario: Menutup menu
- **WHEN** pengunjung menekan tombol tutup atau tombol Escape
- **THEN** menu tertutup dan halaman kembali seperti semula

#### Scenario: Memilih item menu
- **WHEN** pengunjung memilih salah satu item menu
- **THEN** halaman tujuan terbuka dan menu tertutup

### Requirement: Footer
Setiap halaman MUST menampilkan footer berlatar malam berisi logo, alamat, menu dari `content/navigation.ts`, daftar app dari `content/apps.ts`, kontak dari `content/site.ts`, dan ilustrasi garis gedung MSU. Tepi atasnya berbentuk deret jendela bila section sebelumnya terang.

#### Scenario: Informasi kontak di footer
- **WHEN** pengunjung menggulir ke bagian bawah halaman mana pun
- **THEN** alamat, tautan Instagram dan WhatsApp admin, dan daftar layanan MSU terlihat

#### Scenario: App baru di footer
- **WHEN** entri baru ditambahkan ke `content/apps.ts`
- **THEN** app itu muncul di footer tanpa mengubah komponen footer
