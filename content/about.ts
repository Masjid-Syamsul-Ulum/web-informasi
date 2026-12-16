import type {
  AutonomousBody,
  BoardGroup,
  Division,
  HistoryMilestone,
  ImageAsset,
  PastChairman,
} from "./types";

export const profileContent = {
  lead: "Masjid Syamsul 'Ulum (MSU) merupakan masjid raya yang berada di lingkungan Telkom University, Bandung. Sebagai pusat pembinaan keislaman bagi sivitas akademika dan masyarakat, Masjid Syamsul 'Ulum hadir bukan hanya sebagai tempat ibadah, tetapi juga sebagai pusat pendidikan, dakwah, pemberdayaan umat, serta pengembangan karakter yang berlandaskan nilai-nilai Islam.",
  capacitySummary:
    "Dengan kapasitas hingga sekitar 6.000 jamaah, Masjid Syamsul 'Ulum menjadi salah satu masjid kampus terbesar di Indonesia dan menjadi pusat aktivitas spiritual bagi mahasiswa, dosen, tenaga kependidikan, alumni, serta masyarakat sekitar.",
  commitment:
    "Masjid Syamsul 'Ulum terus berkomitmen menjadi pusat peradaban Islam di lingkungan perguruan tinggi yang menghadirkan pelayanan terbaik, membangun generasi muslim yang berakhlak mulia, berwawasan luas, serta mampu memberikan kontribusi nyata bagi masyarakat, bangsa, dan kemajuan peradaban.",
  highlights: [
    {
      value: "1994",
      label: "Pemancangan tiang pertama",
      detail: "28 September 1994 oleh Mendikbud RI Prof. Dr. Wardiman Djojonegoro.",
    },
    {
      value: "1996",
      label: "Peresmian gedung masjid",
      detail: "Diresmikan oleh Menristek RI Prof. Dr. Ing. Bacharudin Jusuf Habibie.",
    },
    {
      value: "6.000",
      label: "Kapasitas jamaah",
      detail: "Salah satu masjid kampus terbesar di Indonesia.",
    },
  ],
  values: [
    "Ikhlas dalam beribadah dan melayani.",
    "Amanah dalam mengelola program dan kepercayaan umat.",
    "Profesional dalam pelayanan.",
    "Kolaboratif dalam membangun kemaslahatan.",
    "Inovatif dalam dakwah dan pendidikan.",
    "Berorientasi pada kebermanfaatan bagi umat dan bangsa.",
  ],
};

export const visionMissionContent = {
  source:
    "Disusun berdasarkan hasil Muktamar Jamaah Masjid Syamsul Ulum Telkom University (Muktamar IX Sabtu, 1 Agustus 2026).",
  vision:
    "Mewujudkan masjid kampus sebagai pusat peradaban madani yang berbasis iman, taqwa, ilmu pengetahuan, teknologi dan seni.",
  missions: [
    "Mengembangkan model pelayanan masjid yang ideal, modern dan bermanfaat bagi ummat.",
    "Menciptakan suasana kehidupan dan pemikiran yang Islami melalui sistem pembinaan yang menghasilkan intelektual muslim yang berakhlakul karimah dan memiliki daya saing global.",
    "Menjalin kerja sama dalam rangka pemberdayaan potensi kreatif ummat berbasis penerapan ilmu pengetahuan, teknologi dan seni.",
  ],
  functions: [
    "Pelayanan ibadah",
    "Pusat pendidikan dan pembinaan",
    "Pusat dakwah dan koordinasi, khususnya di kampus Universitas Telkom",
    "Pusat pemberdayaan ekonomi ummat islam",
    "Pengembangan ilmu pengetahuan dan teknologi Islami",
    "Pengembangan seni dan budaya Islami",
  ],
};

export const historyMilestones: HistoryMilestone[] = [
  {
    period: "1993",
    title: "Awal Mula dan Musholla Ashabul Kahfi",
    paragraphs: [
      "Perjalanan Masjid Syamsul 'Ulum bermula pada tahun 1993 ketika kampus Sekolah Tinggi Teknologi Telkom (STT Telkom) mulai memusatkan kegiatan perkuliahannya di Dayeuhkolot, Kabupaten Bandung. Sebelumnya, kegiatan akademik dinamis berpindah-pindah di beberapa lokasi, seperti Jalan PHH Mustofa, Jalan Gegerkalong Hilir, dan Jalan Soekarno-Hatta Bandung.",
      "Pada masa awal perpindahan ke Dayeuhkolot, area kampus belum memiliki fasilitas ibadah berupa masjid. Civitas akademika memanfaatkan Gedung I sebagai tempat ibadah shalat lima waktu sementara yang dinamai Musholla Ashabul Kahfi. Uniknya, gedung tersebut sebenarnya tidak dirancang untuk menjadi tempat ibadah melainkan direncanakan sebagai pusat layanan laundry, sehingga kondisinya kurang ideal untuk menampung aktivitas peribadahan jamaah.",
    ],
  },
  {
    period: "1993",
    title: "Pembentukan Panitia Pembangunan Masjid",
    paragraphs: [
      "Menyadari pentingnya fasilitas ibadah yang representatif bagi seluruh civitas akademika, Direktur Utama PT Telkom sekaligus Ketua Dewan Pembina Yayasan Pendidikan Telkom (YPT) saat itu, Ir. Setyanto Putra Santosa, memberikan arahan untuk membentuk kepanitiaan pembangunan masjid.",
      "Sebagai respons, mahasiswa bergerak membentuk Panitia Pembangunan Masjid (PPM). Organisasi kepanitiaan ini digerakkan secara aktif oleh para mahasiswa dan diketuai oleh Prasabri Pesti. PPM langsung mengambil langkah strategis dengan menyusun proposal pembangunan yang mengestimasikan total kebutuhan dana sebesar Rp 800.000.000,00.",
    ],
  },
  {
    period: "28 September 1994",
    title: "Pemancangan Tiang Pertama",
    paragraphs: [
      "Langkah besar pembangunan masjid mendapat dukungan signifikan setelah mendapatkan donatur utama dari Malaysia, yaitu Tan Sri Syamsudin Abdul Kodir. Dengan dukungan dana tersebut, pembangunan fisik masjid resmi dimulai.",
      "Momentum bersejarah ini ditandai dengan prosesi pemancangan tiang pertama yang dilaksanakan pada tanggal 28 September 1994. Acara peletakan batu pertama ini diresmikan langsung oleh Menteri Pendidikan dan Kebudayaan Republik Indonesia saat itu, Prof. Dr. Wardiman Djojonegoro.",
    ],
  },
  {
    period: "1995 – 1996",
    title: "Penyelesaian Bangunan dan Peresmian",
    paragraphs: [
      "Hanya dalam waktu satu tahun, tepatnya pada September 1995, konstruksi fisik bangunan masjid berhasil diselesaikan secara menyeluruh. Bangunan ini kemudian resmi dinamai Masjid Syamsul 'Ulum. Pada bulan yang sama, seluruh kegiatan ibadah resmi dipindahkan dari Musholla Ashabul Kahfi ke gedung baru ini. Pengelolaan aktivitas keagamaan di masjid pada masa itu diserahkan di bawah naungan Sentra Kegiatan Islam (SKI), organisasi kerohanian Islam mahasiswa STT Telkom.",
      "Masjid Syamsul 'Ulum akhirnya diresmikan secara formal pada tanggal 9 Mei 1996 oleh Menteri Riset dan Teknologi Republik Indonesia, Prof. Dr. Ing. Bacharudin Jusuf Habibie. Sejak saat itu, masjid ini berdiri teguh sebagai pusat kegiatan ibadah, pembinaan karakter, sosial, dan akademik bagi mahasiswa, pegawai Telkom University, serta masyarakat di lingkungan sekitar kampus.",
    ],
  },
];

export const historyGallery: ImageAsset[] = [
  {
    src: "/images/sejarah/sejarah-1.webp",
    alt: "Dokumentasi Masjid Syamsul 'Ulum Telkom University 1",
  },
  {
    src: "/images/sejarah/sejarah-2.webp",
    alt: "Dokumentasi Masjid Syamsul 'Ulum Telkom University 2",
  },
  {
    src: "/images/sejarah/sejarah-3.webp",
    alt: "Dokumentasi Masjid Syamsul 'Ulum Telkom University 3",
  },
  {
    src: "/images/sejarah/sejarah-4.webp",
    alt: "Dokumentasi Masjid Syamsul 'Ulum Telkom University 4",
  },
  {
    src: "/images/sejarah/sejarah-5.webp",
    alt: "Dokumentasi Masjid Syamsul 'Ulum Telkom University 5",
  },
];

export const pastChairmen: PastChairman[] = [
  {
    name: "Eka Indarto, S.T., M.Eng.",
    period: "Periode 2002 – 2004",
    photo: {
      src: "/images/pengurus/eka-indarto.webp",
      alt: "Eka Indarto, S.T., M.Eng.",
    },
  },
  {
    name: "Assoc. Prof. Dr. Budi Prasetya, S.T., M.T.",
    period: "Periode 2004 – 2007",
    photo: {
      src: "/images/pengurus/budi-prasetya.webp",
      alt: "Assoc. Prof. Dr. Budi Prasetya, S.T., M.T.",
    },
  },
  {
    name: "Assoc. Prof. Dr. Erwin Budi Setiawan, S.Si., M.T.",
    period: "Periode 2007 – 2014",
    photo: {
      src: "/images/pengurus/erwin-budi-lama.webp",
      alt: "Assoc. Prof. Dr. Erwin Budi Setiawan, S.Si., M.T.",
    },
  },
  {
    name: "Assoc. Prof. Dana Sulistyo Kusumo, S.T., M.T., Ph.D.",
    period: "Periode 2014 – 2018",
    photo: {
      src: "/images/pengurus/dana-sulistyo.webp",
      alt: "Assoc. Prof. Dana Sulistyo Kusumo, S.T., M.T., Ph.D.",
    },
  },
  {
    name: "Juli Catur Prasetiawan, S.T., M.T.",
    period: "Periode 2018 – 2022",
    photo: {
      src: "/images/pengurus/juli-catur.webp",
      alt: "Juli Catur Prasetiawan, S.T., M.T.",
    },
  },
  {
    name: "Dr. Mohammad Deni Akbar, S.T., M.Math.",
    period: "Periode 2022 – 2026",
    photo: {
      src: "/images/pengurus/mohammad-deni.webp",
      alt: "Dr. Mohammad Deni Akbar, S.T., M.Math.",
    },
  },
  {
    name: "Dr. Eng. Muhammad Almaududi Pulungan, S.T., M.Eng.",
    period: "Masa Khidmat 2026 – 2029",
    photo: {
      src: "/images/pengurus/muhammad-almaududi-portrait.webp",
      alt: "Dr. Eng. Muhammad Almaududi Pulungan, S.T., M.Eng.",
    },
  },
];

export const structureInfo = {
  title:
    "Struktur Kepengurusan Dewan Kemakmuran Masjid (DKM) Masjid Syamsul 'Ulum Telkom University Bandung",
  period: "Periode 2026 – 2029",
  decreeTitle: "Keputusan Formatur Dewan Kemakmuran Masjid (DKMSU) Syamsul 'Ulum",
  decreeNumber: "01/FORMATUR-DKMSU/SK/IX/2026",
  decreeLocation: "Bandung",
  decreeDate: "1 September 2026",
  executiveChair: {
    name: "Dr. Eng. Muhammad Almaududi Pulungan, S.T., M.Eng.",
    role: "Ketua DKM Syamsul Ulum",
    photo: {
      src: "/images/pengurus/muhammad-almaududi.webp",
      alt: "Dr. Eng. Muhammad Almaududi Pulungan, S.T., M.Eng.",
    },
  },
};

export const advisoryBoards: BoardGroup[] = [
  {
    title: "Dewan Pembina",
    chair: "Ir. Ahmad Tri Hanuranto, M.T.",
    chairPhoto: {
      src: "/images/pengurus/ahmad-tri-hanuranto.webp",
      alt: "Ir. Ahmad Tri Hanuranto, M.T.",
    },
    secretary: "Assoc. Prof. Dr. Kemas Muslim Lhaksmana, S.T., M.ISD.",
    secretaryPhoto: {
      src: "/images/pengurus/kemas-muslim.webp",
      alt: "Assoc. Prof. Dr. Kemas Muslim Lhaksmana, S.T., M.ISD.",
    },
    members: [
      "Prof. Dr. Suyanto, S.T., M.Sc.",
      "Prof. Dr. Adiwijaya, S.Si., M.Si.",
      "Dr. Nurwijayadi, S.T., M.M.",
      "Prof. Dr. Maman Abdurohman, S.T., M.T.",
      "Prof. Ir. Agus Pratondo, S.T., M.T., Ph.D.",
      "Prof. Dr. Ratri Wahyuningtyas, S.T., M.M.",
      "Dr. H. Wido Supraha, ST., M.Si.",
      "Dr. Deden Syarif Hidayatullah, S.Ag., M.Pd.I.",
      "Rinna Fridiana, S.E., M.M.",
    ],
  },
  {
    title: "Dewan Pengawas",
    chair: "Assoc. Prof. Dr. Erwin Budi Setiawan, S.Si., M.T.",
    chairPhoto: {
      src: "/images/pengurus/erwin-budi.webp",
      alt: "Assoc. Prof. Dr. Erwin Budi Setiawan, S.Si., M.T.",
    },
    secretary: "J. Catur Prasetiawan, S.T., M.T.",
    secretaryPhoto: {
      src: "/images/pengurus/catur-prasetiawan.webp",
      alt: "J. Catur Prasetiawan, S.T., M.T.",
    },
    members: [
      "Dr. Ir. Agus Achmad Suhendra, M.T.",
      "Assoc. Prof. Dr. Budi Prasetya, S.T., M.T.",
      "Assoc. Prof. Dana Sulistyo Kusumo, S.T., M.T., Ph.D.",
      "Dr. Mohammad Deni Akbar, S.T., M.Math.",
    ],
  },
];

export const divisions: Division[] = [
  {
    name: "Divisi Tata Kelola dan Jejaring Alumni",
    chair: "Fakhriariq Dwinika Athallah, S.A.B.",
    chairPhoto: {
      src: "/images/pengurus/fakhriariq-dwinika.webp",
      alt: "Fakhriariq Dwinika Athallah, S.A.B.",
    },
    units: [
      {
        name: "Unit Keuangan dan Amal Usaha",
        note: "Professional Hire",
      },
      {
        name: "Unit Pengembangan Jaringan dan Alumni",
        chair: "Dr. Kiki Sudiana, S.T., M.M, GPHR",
        viceChairs: ["Mohammad Ramzy, S.T., M.T."],
        members: [
          "Anton Herutomo, S.T., M.IT.",
          "Ferdian, S.T., M.T.",
          "Siska Komala Sari, S.T., M.T.",
          "Zulfa Fauzia, S.Ds.",
        ],
      },
      {
        name: "Unit Kesekretariatan dan Sumber Daya Manusia",
        note: "Professional Hire",
      },
    ],
  },
  {
    name: "Divisi Operasional Rumah Tangga dan Ibadah",
    chair: "Yanto Nugraha, M.Hum.",
    chairPhoto: {
      src: "/images/pengurus/yanto-nugraha.webp",
      alt: "Yanto Nugraha, M.Hum.",
    },
    units: [
      {
        name: "Unit Operasional Rumah Tangga dan Pengembangan Masjid",
        chair: "Wawan Hermawan, S.M.",
        viceChairs: ["Dzikra Al Azis"],
        members: [
          "Raden Muhammad Bukhori Djajanagara",
          "Muhammad Iqbal Mulyana",
          "Daris Abdur Rasyid",
        ],
      },
      {
        name: "Unit Ibadah",
        chair: "Rafiq Abdurrasyid",
        viceChairs: ["Muhammad Faizaan Maulana"],
        members: [
          "Muhammad Faris Pratama",
          "Farhan Abdillah",
          "Rayyan Nakhlah Prayata",
          "Figo Mandala",
        ],
      },
    ],
  },
  {
    name: "Divisi Pendidikan dan Pembinaan",
    chair: "Fathur Rahman, S.T., M.T.",
    chairPhoto: {
      src: "/images/pengurus/fathur-rahman.webp",
      alt: "Fathur Rahman, S.T., M.T.",
    },
    units: [
      {
        name: "Unit MDT Mentari Ilmu",
        chair: "Saepul Hayat, S.Pd.I.",
        viceChairs: ["Didah Faridah"],
        members: ["Guru Mentari Ilmu"],
      },
      {
        name: "Unit Pembinaan Remaja Islam Sekolah Menengah (PRISMA)",
        chair: "Ardiansyah Ramadhan, S.T., M.T.",
        viceChairs: ["Muhammad Khalil Jundi"],
        members: [
          "Wahyu Nurrosyid, S.Kom.",
          "Muhammad Hanif Taqiuddin, S.T.",
          "Nurul Azizah Humara, A.Md.Kom.",
          "Sabna Nurul Hasanah, S.M.",
        ],
      },
      {
        name: "Unit Madrasah Quran (MQ)",
        chair: "Rochmawati, S.T., M.T.",
        viceChairs: ["Azkadehya Putra Mulyawan", "Nailah Kholishah Ainurrahmi"],
        secretary: "Nida Aulia Nabira",
        members: [
          "Taufik Rahmat Kurniawan, S.Kom., M.T.",
          "Luthfi Romiz Husaini, S.T., M.T.",
          "Muhammad Kafi Fadilah",
          "Arrizal Rizqi Ramadhan",
          "Muhammad Farhat Fathurrahman",
          "Nasya Livya Shaina",
          "Athallah Fauzarta Kaifa Arifin",
          "Feri Rahmansyah",
          "Fatih Muttaqiin",
          "Alisha Kyrania",
          "Aldo Jaya Pratama",
          "Haziq Muhammad Wirdas",
          "Cantika Anggi Anggraheni",
          "Wahidah Nurfadhilah Amalia",
          "Naufal Yero Ar-rahman",
          "Muhammad Keiandra Mecca Sumawiganda",
          "Raghid Muhammad A",
          "Brillian Anugrah Pratama",
          "Khansa Dzakirah",
        ],
      },
      {
        name: "Unit Pembinaan Asrama",
        chair: "Caca Sukma Saeful Hidayat, S.Pd., MBA.",
        viceChairs: ["Moh. Saifudin"],
        members: [
          "Anjaly Fatimah Mardiyana",
          "Perwakilan Departemen Spiritual Senior Residence (SR)",
          "Jundi Haq Darmawan",
        ],
      },
      {
        name: "Unit Pembinaan Kemahasiswaan",
        chair: "Muhammad Ammar Asyraf, S.T., M.T.",
        viceChairs: ["Muhammad Hanif Suryana, A.Md.Kom."],
        members: [
          "Nadhif Althafu Rutam",
          "Rendra Ilham Saputra",
          "Fidia Ramadhanti",
          "Ali Ghimar Budiana",
          "Kepala Kaderisasi Pusat LDK Al Fath",
          "Kepala Kaderisasi Badan Mentoring (BM)",
        ],
      },
      {
        name: "Unit Pembinaan Dosen Pegawai",
        chair: "Muhammad Kodrat, S.T., M.T.",
        members: [
          "Dr. Daduk Merdika Mansur, S.T., M.M.",
          "Dr. Rita Purnamasari, ST., M.T",
          "Cahyo Tri Satrio, M.Eng",
          "Fauzan Ramadhan, S.Kom., M.Kom.",
          "Hasmawati, S.Kom., M. Kom.",
          "Dr. Fitri Susanti, S.T., M.T.",
        ],
      },
    ],
  },
  {
    name: "Divisi Dakwah dan Ta'lim",
    chair: "Dr. Nopendri, S.Si., M.Si.",
    chairPhoto: {
      src: "/images/pengurus/nopendri.webp",
      alt: "Dr. Nopendri, S.Si., M.Si.",
    },
    units: [
      {
        name: "Unit Ta'lim dan Hari Besar Islam",
        chair: "Wahidin, S.T., M.T.",
        viceChairs: ["Syafiq Tristan Taruna"],
        members: [
          "Mohammad As'ad Rosyadi, S.Pd., M.T.",
          "Hasan Habiburrahman",
          "Candra Wijaya",
        ],
      },
      {
        name: "Unit Layanan Konseling",
        chair: "Haryasena Panduwiyasa S.Kom., M.T., CPHRM",
        members: [
          "Reza Noor Umboro S.H.I., M.E.",
          "Dr. Rita Destiwati, S.S., M.Si.",
          "Mada Adriani",
        ],
      },
      {
        name: "Unit Sains dan Teknologi",
        chair: "Dr. Eng. Asep Suhendi, S.Si., M.Si.",
        viceChairs: ["Muhammad Fadhlan Al Fattah, S.Ds."],
        members: [
          "Dr. Agus Kusnayat, S.T., M.T.",
          "Assoc. Prof. Dr. Eng. Khoirul Anwar, S.T., M.Eng.",
          "Nuslih Jamiat, S.E., M.M.",
          "Prof. Dr. Fajar Ciptandi, S.Ds., M.Ds.",
          "Hilman Fauzi Tresna, S.T., M.T., Ph.D.",
        ],
      },
      {
        name: "Unit Syiar Ramadhan dan Idul Adha",
        chair: "Zaky Fauzi",
        viceChairs: ["Reifirza Rachman"],
        members: [
          "Muhammad Fajri Al Farizy",
          "Muhammad Raihan",
          "Rayazka Aris Fadhilah Nugraha",
        ],
      },
      {
        name: "Unit Kemuslimahan Dosen dan Pegawai",
        chair: "Shinta Yulia Puspitasari, S.T., M.T.",
        viceChairs: ["Prati Hutari Gani. S.T., M.T."],
        members: [
          "Dr. Fhira Nhita, S.T., M.T.",
          "Dr. Ikke Dian Oktaviani, S.Kom., M.kom",
          "Wulandari, S.Kom",
          "Ayu Siti Aminah, S.T., M.T.",
          "Widi Astuti S.T., M.Kom.",
          "Hasmita S, S.Kom.",
          "Tsabita Amaliya Athifah, S.T.",
          "Fifinella Rahma, S.Kom., M.Kom.",
          "Naziah Amalia, S. Kom.",
          "Mutia Khadijah Az Zahra, S.Kom.",
        ],
      },
      {
        name: "Unit Kemuslimahan Muda dan Masyarakat",
        chair: "Vina Septiana",
        viceChairs: ["Kharomah Lusiana"],
        members: [
          "Firsya Ridwan Musa",
          "Aisyah Qurrota Aini",
          "Khansa Dzakirah",
          "Fauziyyah Butsaina Rifdah",
          "Nur Nihayah Su'udi",
        ],
      },
    ],
  },
  {
    name: "Divisi Hubungan Masyarakat, Kerjasama, dan Media",
    chair: "Faishal Mufied Al Anshary, S.Kom., M.Kom., M.Sc.",
    chairPhoto: {
      src: "/images/pengurus/faishal-mufied.webp",
      alt: "Faishal Mufied Al Anshary, S.Kom., M.Kom., M.Sc.",
    },
    units: [
      {
        name: "Unit Hubungan Masyarakat dan Kerjasama",
        chair: "Ahmad Adli, S.Kom., M.Kom.",
        viceChairs: ["Naufal Arkan Wahib"],
        members: ["Ruslih", "Naufal Rizqullah Fatoni"],
      },
      {
        name: "Unit Media dan Informasi",
        chair: "Amir Hamzah, S.T.",
        viceChairs: ["Mega Bintang Prayoga"],
        members: [
          "Muhammad F____r Ṛ____",
          "Hidayat Nurul Abdi",
          "Muhammad Alwan Mu'afa",
          "Muhammad Faiz Wamese",
          "Haidar Rafi Wibowo",
        ],
      },
      {
        name: "Unit Teknologi Informasi",
        chair: "Fadhlulloh Bagas S., S.Kom.",
        viceChairs: ["Tio Haidar Hanif, S.Kom."],
        members: [
          "Syafri Fajarian, A.Md.Kom.",
          "Raffi Ihza Zuhairnawan, S.Kom.",
          "Wildan Syukri Niam, S.Kom.",
          "Nabiel Ilmana Al-Ghifary",
          "Ikhlasul Rafidhia Ramadhana",
          "Lukman Hakim A.",
        ],
      },
    ],
  },
];

export const autonomousBodies: AutonomousBody[] = [
  {
    name: "LDK Al Fath Telkom University",
    shortName: "LDK Al-Fath",
    summary: "Lembaga dakwah kampus sejak 2013.",
    description:
      "Lembaga Dakwah Kampus tingkat universitas di Telkom University, Bandung, yang berdiri pada 28 November 2013 dari gabungan empat LDK institusi sebelumnya (SKI IT Telkom, Gamus IM Telkom, L-Syami Politeknik Telkom, dan KISI STISI Telkom).",
    logo: {
      src: "/images/logos/al-fath.png",
      alt: "Logo LDK Al Fath Telkom University",
      width: 290,
      height: 409,
    },
  },
  {
    name: "Badan Mentoring (BM)",
    shortName: "Badan Mentoring",
    summary: "Pembinaan keislaman melalui mentoring.",
    logo: {
      src: "/images/logos/badan-mentoring.png",
      alt: "Logo Badan Mentoring",
      width: 512,
      height: 512,
    },
  },
  {
    name: "Madrasah Qur'an (MQ) Syamsul 'Ulum",
    shortName: "MQSU",
    summary: "Madrasah Al-Qur'an Syamsul 'Ulum.",
    logo: {
      src: "/images/logos/mqsu.png",
      alt: "Logo Madrasah Qur'an Syamsul 'Ulum",
      width: 512,
      height: 512,
    },
  },
  {
    name: "PRISMA (Pembinaan Remaja Islam Siswa Menengah)",
    shortName: "PRISMA",
    summary: "Pembinaan remaja Islam siswa menengah.",
    logo: {
      src: "/images/logos/prisma.png",
      alt: "Logo PRISMA",
      width: 512,
      height: 512,
    },
  },
  {
    name: "MDT Mentari Ilmu",
    shortName: "MDT Mentari Ilmu",
    summary: "Pendidikan diniyah untuk anak-anak.",
    logo: {
      src: "/images/logos/ilmy.png",
      alt: "Logo MDT Mentari Ilmu (ILMY)",
      width: 512,
      height: 512,
    },
  },
  {
    name: "LAZIS Syamsul Ulum (LAZISSU)",
    shortName: "LAZISSU",
    summary: "Lembaga amil zakat sejak 2012.",
    description:
      "Lembaga Amil Zakat yang berdiri sejak tahun 2012 dan berfokus pada penguatan nilai-nilai pendidikan, sosial, serta pemberdayaan umat sesuai prinsip syariah. Pada tahun 2025 resmi menjadi Lembaga Amil Zakat skala Provinsi.",
    logo: {
      src: "/images/logos/lazissu.png",
      alt: "Logo LAZIS Syamsul Ulum (LAZISSU)",
      width: 404,
      height: 379,
    },
  },
  {
    name: "Al Hadiy Keluarga Muslim Pascasarjana Telkom University",
    shortName: "Al Hadiy",
    summary: "Keluarga muslim pascasarjana.",
    description:
      "Keluarga Muslim Pascasarjana Telkom University. Nama Al Hadiy terinspirasi dari Asmaul Husna yang berarti memberi petunjuk, sebagai wadah mengamalkan ilmu untuk memberi manfaat seluas-luasnya.",
    logo: {
      src: "/images/logos/al-hadiy.webp",
      alt: "Logo Keluarga Muslim Pascasarjana Telkom University (Al Hadiy)",
      width: 512,
      height: 512,
    },
  },
];

export const wajihahLogos = [
  {
    src: "/images/logos/telkom-university.png",
    alt: "Telkom University",
    width: 512,
    height: 227,
  },
  {
    src: "/images/logos/dkmsu.png",
    alt: "DKM Syamsul 'Ulum",
    width: 512,
    height: 512,
  },
  {
    src: "/images/logos/al-fath.png",
    alt: "LDK Al-Fath Telkom University",
    width: 290,
    height: 409,
  },
  {
    src: "/images/logos/badan-mentoring.png",
    alt: "Badan Mentoring",
    width: 512,
    height: 512,
  },
  {
    src: "/images/logos/mqsu.png",
    alt: "Madrasah Qur'an Syamsul 'Ulum",
    width: 512,
    height: 512,
  },
  {
    src: "/images/logos/prisma.png",
    alt: "PRISMA",
    width: 512,
    height: 512,
  },
  {
    src: "/images/logos/ilmy.png",
    alt: "MDT Mentari Ilmu (ILMY)",
    width: 512,
    height: 512,
  },
  {
    src: "/images/logos/lazissu.png",
    alt: "LAZIS Syamsul Ulum (LAZISSU)",
    width: 404,
    height: 379,
  },
  {
    src: "/images/logos/al-hadiy.webp",
    alt: "Al Hadiy Pascasarjana Telkom University",
    width: 512,
    height: 512,
  },
];
