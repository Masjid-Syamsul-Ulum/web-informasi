export const hero = {
  name: ["Syamsul", "‘Ulum"],
  description: "Masjid kampus Telkom University",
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
  title: "Bersama",
  titleLight: "memakmurkan masjid.",
  link: { label: "Lihat semua lembaga", href: "/tentang" },
  // Urutan jendela di fasad: kecil dan besar berselang-seling seperti gedung aslinya
  order: ["Badan Mentoring", "LDK Al-Fath", "MQSU", "LAZISSU", "PRISMA", "Al Hadiy", "MDT Mentari Ilmu"],
};

export const origin = {
  title: "Sejarah singkat Masjid Syamsul ‘Ulum",
  // Angka terakhir tahun berputar saat digulir, jadi tiga angka awalnya harus sama
  decade: "199",
  steps: [
    { digit: "3", text: "Berawal dari Musholla Ashabul Kahfi." },
    { digit: "4", text: "Pemancangan tiang pertama." },
    { digit: "5", text: "Bangunan masjid selesai." },
    { digit: "6", text: "Diresmikan oleh B.J. Habibie." },
  ],
  link: { label: "Baca sejarah lengkap", href: "/tentang/sejarah" },
};

export const rooms = {
  title: "Ruang untuk",
  titleLight: "kegiatan jamaah.",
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
  title: "Kajian sore",
  titleLight: "Senin dan Kamis.",
  time: "16.30",
  image: { src: "/images/home/plaza.jpg", alt: "Plaza Masjid Syamsul ‘Ulum di bawah kanopi lengkung saat sore" },
  description: "Di Plaza MSU hingga menjelang Maghrib, dengan takjil bagi yang berpuasa.",
  link: { label: "Jadwal di Instagram", href: "https://www.instagram.com/syamsululum.telkomuniversity" },
};

export const closing = {
  title: "Rapatkan",
  titleLight: "saf.",
  image: { src: "/images/home/saf.jpg", alt: "Jamaah berdiri rapat dalam satu saf di Masjid Syamsul ‘Ulum" },
  description: "Sholat Jumat di Masjid Syamsul ‘Ulum dan Gedung TULT lantai 2.",
  infak: { label: "Infak", href: "/infak" },
};
