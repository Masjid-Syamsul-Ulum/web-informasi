import { historyMilestones, pastChairmen } from "@/content/about";
import type { GalleryPhoto, TimelineItem } from "@/content/types";

// Data untuk contoh di katalog. Sejarah dan nama orang diambil dari content/about.ts, sisanya hanya peraga.

export const timeline: TimelineItem[] = [
  {
    year: "1993",
    title: "Musholla Ashabul Kahfi",
    summary: "Kampus belum punya masjid. Sholat lima waktu berlangsung di Gedung I, yang semula disiapkan untuk layanan laundry.",
    detail: historyMilestones[0].paragraphs,
  },
  {
    year: "1994",
    date: "28 September 1994",
    title: "Pemancangan tiang pertama",
    summary: "Pembangunan dimulai dengan dukungan Tan Sri Syamsudin Abdul Kodir, donatur utama dari Malaysia.",
    detail: historyMilestones[2].paragraphs,
  },
  {
    year: "1996",
    date: "9 Mei 1996",
    title: "Diresmikan oleh B.J. Habibie",
    summary: "Masjid yang selesai dibangun pada September 1995 ini diresmikan Menteri Riset dan Teknologi.",
    detail: historyMilestones[3].paragraphs,
  },
];

export const chairmen = pastChairmen.map(({ name, period, photo }) => ({ name, role: period, photo }));

export const photos: GalleryPhoto[] = [
  { src: "/images/home/hall.jpg", alt: "Ruang utama dengan lantai kayu", caption: "Ruang utama" },
  { src: "/images/home/dusk.jpg", alt: "Masjid saat Maghrib, terpantul di genangan air", caption: "Halaman depan saat Maghrib" },
  { src: "/images/sejarah/sejarah-2.webp", alt: "Dinding gedung dengan tulisan Syamsul 'Ulum", caption: "Dinding bertuliskan Syamsul ‘Ulum" },
  { src: "/images/home/plaza.jpg", alt: "Plaza di bawah kanopi lengkung", caption: "Plaza MSU" },
  { src: "/images/sejarah/sejarah-5.webp", alt: "Taman di sisi gedung masjid", caption: "Taman di sisi masjid" },
];

export const events = [
  { title: "Kenali Bacaan Al-Qur’an", date: "2026-12-18", time: "18.15 WIB", location: "Dorm Hall", href: "#eventrow" },
  { title: "Gerakan Subuh Berjamaah", date: "2026-12-20", time: "03.40 WIB", location: "Masjid TULT lantai 2", href: "#eventrow" },
  { title: "Kajian sore Plaza MSU", date: "2026-12-21", time: "16.30 WIB", location: "Plaza MSU", href: "#eventrow" },
];
