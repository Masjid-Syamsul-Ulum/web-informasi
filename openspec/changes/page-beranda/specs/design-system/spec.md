## MODIFIED Requirements

### Requirement: Design tokens terpusat
Warna, font, dan radius MUST didefinisikan sekali sebagai design tokens di `app/globals.css`. Komponen MUST memakai token itu lewat kelas Tailwind, bukan nilai hex atau angka acak. Token warna: `brand-950`, `brand-900` (#005124), `brand-700` (#0F7C3F), `brand-100`, `gold-400`, `night`, `dusk`, `sunlight`, `ink` (#202020), `surface` (#F4F4F4), dan `cream`. Gradasi langit dan cahaya yang hanya dipakai satu adegan beranda boleh ditulis di `app/home.css`.

#### Scenario: Komponen memakai warna brand
- **WHEN** developer memberi warna hijau utama pada sebuah komponen
- **THEN** komponen memakai kelas token seperti `bg-brand-700`, bukan `bg-[#0F7C3F]`

#### Scenario: Warna brand diganti
- **WHEN** nilai token `brand-700` diubah di `app/globals.css`
- **THEN** semua komponen yang memakai token itu ikut berubah tanpa mengedit file komponen

### Requirement: Tombol dengan micro-interaction
`Button` MUST punya varian `primary`, `gold`, `outline`, `light`, dan `ghost` (untuk di atas foto), dan MUST dirender sebagai link kalau diberi `href`. Saat hover, panah berganti dan seberkas cahaya menyapu tombol. Tombol mengecil sedikit saat ditekan, dan cincin emas muncul saat fokus keyboard. Gerak MUST dimatikan untuk pengguna yang memilih reduced motion.

#### Scenario: Tombol sebagai link
- **WHEN** `Button` diberi `href="/infak"`
- **THEN** yang dirender adalah link ke `/infak` dengan tampilan tombol

#### Scenario: Hover tombol
- **WHEN** kursor berada di atas tombol
- **THEN** cahaya menyapu tombol dari kiri ke kanan, panah lama keluar ke kanan atas, dan panah baru masuk

#### Scenario: Reduced motion
- **WHEN** sistem pengunjung memakai pengaturan reduced motion
- **THEN** panah dan cahaya tidak bergerak, dan tombol tetap bisa dipakai
