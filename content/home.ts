export const hero = {
  name: ["Syamsul", "‘Ulum"],
  meaning: "Artinya matahari ilmu.",
  place: "Masjid kampus Telkom University.",
  image: {
    src: "/images/home/dusk.jpg",
    alt: "Masjid Syamsul ‘Ulum saat Maghrib, lampunya menyala dan terpantul di genangan air hujan",
  },
  route: {
    label: "Rute ke masjid",
    href: "https://www.google.com/maps/search/?api=1&query=Masjid%20Syamsul%20Ulum%20Telkom%20University",
  },
};

export const institutions = {
  title: "Tujuh lembaga,",
  titleLight: "satu atap.",
  link: { label: "Lihat semua lembaga", href: "/tentang" },
  // Urutan jendela di fasad: kecil dan besar berselang-seling seperti gedung aslinya
  order: ["Badan Mentoring", "LDK Al-Fath", "MQSU", "LAZISSU", "PRISMA", "Al Hadiy", "MDT Mentari Ilmu"],
};

export const origin = {
  title: "Sejarah singkat Masjid Syamsul ‘Ulum",
  // Angka terakhir tahun berputar saat digulir, jadi tiga angka awalnya harus sama
  decade: "199",
  steps: [
    { digit: "3", text: "Berawal dari calon ruang laundry." },
    { digit: "4", text: "Tiang pertama dipancang." },
    { digit: "5", text: "Masjidnya berdiri." },
    { digit: "6", text: "Diresmikan B.J. Habibie." },
  ],
  link: { label: "Baca sejarahnya", href: "/tentang/sejarah" },
};

export const rooms = {
  title: "Ruang ini",
  titleLight: "bisa kamu pakai.",
  image: { src: "/images/home/hall.jpg", alt: "Ruang utama Masjid Syamsul ‘Ulum dengan lantai kayu yang memantulkan cahaya" },
  cta: { label: "Pinjam ruang", href: "https://syamsululum.site" },
  // Nama dan kapasitas mengikuti app Peminjaman Fasilitas
  list: [
    { name: "Ruang Utama", capacity: 500 },
    { name: "Ruang Rapat", capacity: 50 },
    { name: "Ruang VIP", capacity: 20 },
    { name: "Ruang Diskusi", capacity: 20 },
  ],
};

export const kajian = {
  title: "Senin",
  titleLight: "dan Kamis.",
  time: "16.30",
  image: { src: "/images/home/plaza.jpg", alt: "Plaza Masjid Syamsul ‘Ulum di bawah kanopi lengkung saat sore" },
  description: "Kajian sore di Plaza MSU sampai menjelang Maghrib. Takjil gratis untuk yang berpuasa.",
  link: { label: "Jadwal di Instagram", href: "https://www.instagram.com/syamsululum.telkomuniversity" },
};

export const closing = {
  title: "Rapatkan",
  titleLight: "saf.",
  image: { src: "/images/home/saf.jpg", alt: "Jamaah berdiri rapat dalam satu saf di Masjid Syamsul ‘Ulum" },
  description: "Sholat Jumat ada di dua tempat: Gate 4 dan TULT lantai 2.",
  infak: { label: "Infak", href: "/infak" },
};
