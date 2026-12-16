## ADDED Requirements

### Requirement: Hero dengan jadwal sholat hidup
Layar pertama beranda MUST menampilkan foto masjid memenuhi layar, nama masjid sebagai judul utama, tombol rute ke masjid, dan lima waktu sholat hari ini untuk Kabupaten Bandung dalam WIB. Waktu sholat berikutnya MUST disorot.

#### Scenario: Membuka beranda siang hari
- **WHEN** pengunjung membuka beranda pukul 13.00 WIB
- **THEN** kelima waktu sholat terlihat tanpa menggulir, Ashar disorot, dan di layar lebar ada keterangan sisa waktunya

#### Scenario: Hari Jumat
- **WHEN** hari ini Jumat menurut WIB
- **THEN** label Dzuhur berganti menjadi "Jumat"

#### Scenario: Pengunjung di zona waktu lain
- **WHEN** jam perangkat pengunjung memakai zona waktu selain WIB
- **THEN** jadwal dan waktu berikutnya tetap dihitung menurut WIB

### Requirement: Tujuh lembaga sebagai jendela fasad
Beranda MUST menampilkan tujuh lembaga MSU sebagai jendela yang menyala, masing-masing dengan logonya. Memilih sebuah jendela MUST menampilkan nama dan satu kalimat tentang lembaga itu.

#### Scenario: Memilih jendela
- **WHEN** pengunjung mengarahkan kursor, menyentuh, atau memberi fokus keyboard pada jendela LDK Al-Fath
- **THEN** jendela itu paling terang, jendela lain meredup sesuai jaraknya, dan keterangan LDK Al-Fath tampil

#### Scenario: Belum ada interaksi
- **WHEN** section terlihat dan pengunjung belum memilih jendela
- **THEN** lampu berpindah sendiri dari jendela ke jendela, lalu berhenti berpindah setelah pengunjung memilih

### Requirement: Sejarah yang berjalan saat digulir
Beranda MUST menceritakan berdirinya masjid dalam empat tahun, 1993 sampai 1996, masing-masing satu kalimat, dengan tautan ke `/tentang/sejarah`.

#### Scenario: Menggulir adegan sejarah
- **WHEN** pengunjung menggulir dari awal sampai akhir adegan
- **THEN** angka tahun berganti dari 1993 ke 1996, langit berubah dari malam ke pagi, dan gedung masjid berdiri bertahap

### Requirement: Ruang yang bisa dipinjam
Beranda MUST menampilkan ruang yang bisa dipinjam beserta kapasitasnya, dengan tautan ke app Peminjaman Fasilitas.

#### Scenario: Ingin meminjam ruang
- **WHEN** pengunjung menekan "Pinjam ruang" atau salah satu nama ruang
- **THEN** app Peminjaman Fasilitas terbuka

### Requirement: Jadwal kajian rutin
Beranda MUST menampilkan hari, jam, dan tempat kajian rutin, dengan tautan ke Instagram MSU untuk jadwal terbaru.

#### Scenario: Mencari jadwal kajian
- **WHEN** pengunjung sampai di adegan kajian
- **THEN** hari, jam mulai, dan lokasinya terbaca dalam satu layar

### Requirement: Penutup dengan ajakan
Beranda MUST ditutup dengan lokasi sholat Jumat, tombol rute, dan tombol infak.

#### Scenario: Sampai di akhir beranda
- **WHEN** pengunjung menggulir sampai penutup
- **THEN** dua lokasi sholat Jumat, tombol rute, dan tombol Infak terlihat dalam satu layar

### Requirement: Gerak tidak menghalangi isi
Semua isi beranda MUST bisa dibaca dan semua tautannya MUST bisa dipakai tanpa animasi, dengan keyboard, dan di layar HP.

#### Scenario: Reduced motion atau browser lama
- **WHEN** pengunjung memakai reduced motion, atau browsernya belum mendukung animasi berbasis guliran
- **THEN** setiap adegan tampil diam dan berurutan dengan isi yang sama

#### Scenario: Berpindah dengan tombol Tab
- **WHEN** pengunjung memindahkan fokus ke tautan di adegan yang belum terlihat
- **THEN** halaman bergulir ke titik adegan itu terbaca dan tautannya terlihat

#### Scenario: Lebar HP
- **WHEN** beranda dibuka di lebar 375 px
- **THEN** tidak ada bagian yang meluber ke samping dan semua teks terbaca
