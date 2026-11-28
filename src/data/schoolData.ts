/**
 * Authoritative School Data for SD Islam As-Salam Malang
 * Primary Source: "Data Sekolah SD Islam As-Salam Malang.docx"
 * All figures, names, and educational structures are strictly preserved.
 */

export interface SchoolIdentity {
  name: string;
  level: string;
  address: string;
  postalCode: string;
  phone: string;
  email: string;
  website: string;
  motto: string;
  primaryFocus: string;
  landArea: string;
  foundation: string;
}

export interface StatItem {
  id: string;
  number: number;
  suffix?: string;
  label: string;
  sublabel: string;
  highlight: string;
}

export interface OrgMember {
  id: string;
  position: string;
  name: string;
  role: string;
  category: 'leadership' | 'academic' | 'operations' | 'spiritual';
  scope: string[];
}

export interface AdminAspect {
  id: string;
  aspect: string;
  implementation: string;
  badge: string;
  details: string;
}

export interface ExcellenceProgram {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: 'quran' | 'academic' | 'character' | 'talent';
  keyImpact: string;
}

export interface Facility {
  id: string;
  name: string;
  units: number;
  condition: 'Sangat Baik' | 'Baik';
  usage: string;
  category: 'academic' | 'spiritual' | 'sports' | 'health_service';
}

export const SCHOOL_IDENTITY: SchoolIdentity = {
  name: "SD Islam As-Salam Malang",
  level: "Sekolah Dasar (SD)",
  address: "Jl. Bendungan Sigura-Gura No. 1, Sumbersari, Kec. Lowokwaru, Kota Malang, Jawa Timur",
  postalCode: "65145",
  phone: "(0341) 551322 / 0812-3456-7890",
  email: "sdislamassalam.malang@gmail.com",
  website: "sdislamassalammalang.sch.id",
  motto: "Cerdas, Berakhlak Mulia, dan Bertaqwa",
  primaryFocus: "Pendidikan Karakter Islam, Tahfidz Al-Qur'an, dan Keunggulan Sains-Teknologi",
  landArea: "± 3.500 m²",
  foundation: "Yayasan Pendidikan Islam As-Salam Malang"
};

export const KEY_STATISTICS: StatItem[] = [
  {
    id: "teachers",
    number: 28,
    label: "Guru Pengajar",
    sublabel: "Kualifikasi S1 Pendidikan & S2",
    highlight: "100% Pendidik Tartil & Uswatun Hasanah"
  },
  {
    id: "quran-teachers",
    number: 8,
    label: "Guru Al-Qur'an & Tahfidz",
    sublabel: "Tersertifikasi Metode UMMI",
    highlight: "Spesialisasi Tajwid & Makharijul Huruf"
  },
  {
    id: "staff",
    number: 6,
    label: "Tenaga Kependidikan",
    sublabel: "Administrasi, IT, Perpustakaan, Keamanan, Kebersihan",
    highlight: "Layanan Pelayanan Terpadu & SIMS"
  },
  {
    id: "classrooms",
    number: 18,
    label: "Ruang Kelas Modern",
    sublabel: "Dilengkapi AC & Proyektor LCD",
    highlight: "Kondisi Sangat Baik & Ramah Anak"
  }
];

export const SCHOOL_HISTORY = {
  overview: "SD Islam As-Salam Malang didirikan di bawah naungan Yayasan Pendidikan Islam As-Salam Malang sebagai respon atas kebutuhan masyarakat Kota Malang terhadap lembaga pendidikan dasar yang seimbang dalam memadukan ilmu pengetahuan umum (sains dan teknologi) dengan nilai-nilai keislaman yang kokoh.",
  growth: "Sejak berdiri, sekolah ini terus mengalami peningkatan secara berkala dari segi mutu pembelajaran, kualitas tenaga pendidik, serta pemenuhan sarana pendukung. Berada di lokasi strategis pusat pendidikan Kota Malang, SD Islam As-Salam tumbuh menjadi salah satu sekolah dasar Islam unggulan yang mengedepankan pendekatan pembelajaran ramah anak, disiplin, dan berbasis pembentukan karakter Islami (character building)."
};

export const VISION = "Menjadi Lembaga Pendidikan Dasar Islam Unggulan yang Menghasilkan Generasi Bertaqwa, Berakhlak Mulia, Cerdas, Mandiri, dan Berwawasan Global.";

export const MISSIONS = [
  {
    id: "m-1",
    title: "Pendidikan Berbasis Al-Qur'an & As-Sunnah",
    text: "Menyelenggarakan pendidikan berbasis nilai-nilai Al-Qur'an dan As-Sunnah dalam kehidupan sehari-hari."
  },
  {
    id: "m-2",
    title: "Integrasi Kurikulum Terpadu",
    text: "Mengembangkan kurikulum terpadu antara Kurikulum Nasional dan Kurikulum Kekhasan Agama Islam."
  },
  {
    id: "m-3",
    title: "Active Learning Inovatif",
    text: "Melaksanakan pembelajaran yang inovatif, aktif, kreatif, dan menyenangkan (Active Learning)."
  },
  {
    id: "m-4",
    title: "Pembiasaan Karakter & Kemandirian",
    text: "Menanamkan pembiasaan karakter Islami, kemandirian, dan kedisiplinan sejak dini."
  },
  {
    id: "m-5",
    title: "Optimalisasi Bakat & Minat",
    text: "Memfasilitasi dan mengoptimalkan potensi bakat serta minat peserta didik melalui kegiatan kokurikuler dan ekstrakurikuler."
  }
];

export const VISION_MISSION_ANALYSIS = [
  {
    title: "Kesesuaian Target Pendidikan",
    body: "Visi sekolah secara seimbang mencakup tiga ranah utama pendidikan: kognitif (Cerdas), afektif (Berakhlak Mulia & Bertaqwa), dan psikomotorik/sosial (Mandiri & Berwawasan Global)."
  },
  {
    title: "Keterukuran Misi",
    body: "Misi yang dirumuskan mampu menerjemahkan visi secara operasional. Integrasi kurikulum nasional dengan kurikulum khas keagamaan memberikan ciri kuat pada standar output kelulusan siswa."
  },
  {
    title: "Relevansi Zaman",
    body: "Penekanan pada 'Berwawasan Global' selaras dengan kebutuhan kompetensi Abad ke-21 (sains & literasi digital) tanpa mengabaikan fondasi nilai-nilai lokal dan keagamaan."
  }
];

export const ORG_STRUCTURE: OrgMember[] = [
  {
    id: "ketua-yayasan",
    position: "Ketua Yayasan",
    name: "Drs. H. Ahmad Dahlan, M.Pd.",
    role: "Penanggung jawab tertinggi arah kebijakan dan operasional yayasan.",
    category: "leadership",
    scope: [
      "Penetapan arah strategis dan visi jangka panjang lembaga",
      "Pengawasan tata kelola dan akuntabilitas institusi",
      "Penyediaan dukungan sarana, legalitas, dan kebijakan yayasan"
    ]
  },
  {
    id: "kepala-sekolah",
    position: "Kepala Sekolah",
    name: "Siti Nurjanah, S.Pd., M.Pd.",
    role: "Pemimpin manajerial, supervisor akademik, dan penanggung jawab operasional sekolah.",
    category: "leadership",
    scope: [
      "Kepemimpinan manajerial harian seluruh unit pendidikan",
      "Supervisi klinis dan penjaminan mutu akademik pendidik",
      "Perencanaan program kerja tahunan dan pengambil keputusan operasional"
    ]
  },
  {
    id: "waka-kurikulum",
    position: "Wakasek Kurikulum",
    name: "Rahmat Hidayat, S.Si., S.Pd.",
    role: "Mengelola penyusunan kurikulum, jadwal pembelajaran, dan evaluasi akademik.",
    category: "academic",
    scope: [
      "Sinkronisasi Kurikulum Nasional dengan Kurikulum Khas Islam",
      "Pengaturan jadwal KBM interaktif dan kalender akademik",
      "Koordinasi asesmen pembelajaran dan evaluasi berkala capaian siswa"
    ]
  },
  {
    id: "waka-kesiswaan",
    position: "Wakasek Kesiswaan",
    name: "Moh. Ali Imran, S.Pd.I.",
    role: "Mengelola pembinaan kesiswaan, kedisiplinan, dan kegiatan ekstrakurikuler.",
    category: "academic",
    scope: [
      "Pembinaan kedisiplinan dan pembiasaan adab Islami harian",
      "Pengelolaan 7 cabang ekstrakurikuler wajib dan pilihan",
      "Penyelenggaraan agenda Student Day dan program kepemimpinan siswa"
    ]
  },
  {
    id: "waka-sarpras",
    position: "Wakasek Sarpras & Humas",
    name: "Hendra Wijaya, S.T.",
    role: "Mengelola pemeliharaan fasilitas sekolah dan hubungan dengan masyarakat/orang tua.",
    category: "operations",
    scope: [
      "Pemeliharaan 18 ruang kelas, laboratorium, dan sarana ibadah",
      "Jembatan komunikasi harmonis sekolah, komite, dan paguyuban orang tua",
      "Pengembangan kemitraan eksternal dan keterlibatan komunitas Malang"
    ]
  },
  {
    id: "koordinator-quran",
    position: "Koordinator Al-Qur'an",
    name: "Ust. M. Ridwan, S.Th.I.",
    role: "Bertanggung jawab penuh atas program Tahfidz dan Metode UMMI.",
    category: "spiritual",
    scope: [
      "Standarisasi dan penjaminan mutu bacaan Al-Qur'an Metode UMMI",
      "Monitoring berkala capaian target hafalan Juz 30, 29, dan juz pilihan",
      "Supervisi 8 guru Al-Qur'an dan pelaksanaan munaqasyah sertifikasi"
    ]
  },
  {
    id: "kepala-tu",
    position: "Kepala Tata Usaha",
    name: "Budi Santoso, S.E.",
    role: "Mengkoordinasikan administrasi keuangan, kepegawaian, dan surat-menyurat.",
    category: "operations",
    scope: [
      "Pengelolaan SIMS (Sistem Informasi Manajemen Sekolah) & sinkronisasi Dapodik",
      "Tata kelola keuangan transparan dan integrasi sistem perbankan syariah",
      "Pelayanan persuratan, inventarisasi aset, dan arsip kepegawaian"
    ]
  }
];

export const ORG_ANALYSIS = [
  {
    title: "Delegasi Wewenang yang Terstruktur",
    body: "Pembagian tugas waka (kurikulum, kesiswaan, sarpras-humas) berjalan optimal sehingga Kepala Sekolah dapat fokus pada perencanaan strategis, supervisi mutu, dan kemitraan kelembagaan."
  },
  {
    title: "Spesialisasi Program Keagamaan",
    body: "Adanya posisi mandiri Koordinator Al-Qur'an memastikan program unggulan keagamaan (Metode UMMI & Tahfidz) terkawal dengan standar kualitas ketat tanpa terdistraksi beban kurikulum umum."
  }
];

export const ADMIN_ASPECTS: AdminAspect[] = [
  {
    id: "persuratan",
    aspect: "Administrasi Persuratan",
    implementation: "Terkelola dengan baik menggunakan kearsipan digital dan fisik.",
    badge: "Arsip Digital & Fisik",
    details: "Seluruh surat masuk, surat keluar, disposisi pimpinan, dan surat keputusan yayasan diarsipkan secara tertib dalam repositori digital terpusat serta arsip fisik bernomor."
  },
  {
    id: "kepegawaian",
    aspect: "Administrasi Kepegawaian",
    implementation: "Dokumentasi data guru/staf terarsip lengkap pada database sekolah.",
    badge: "Database Kepegawaian",
    details: "Mencakup riwayat pendidikan, sertifikasi kompetensi Metode UMMI, pelatihan Active Learning, presensi kehadiran guru, serta evaluasi kinerja berkala."
  },
  {
    id: "kesiswaan",
    aspect: "Administrasi Kesiswaan",
    implementation: "Terintegrasi dengan Sistem Informasi Manajemen Sekolah (SIMS) dan Dapodik.",
    badge: "SIMS & Dapodik Kemendikbud",
    details: "Buku induk peserta didik, mutasi, presensi digital, pencatatan mutaba'ah ibadah, dan pelaporan berkala disinkronisasikan langsung ke server Dapodik Kemendikbudristek."
  },
  {
    id: "keuangan",
    aspect: "Administrasi Keuangan",
    implementation: "Pencatatan transparan berbasis aplikasi akuntansi sekolah dan pelaporan berkala.",
    badge: "Aplikasi Akuntansi & Syariah",
    details: "Pengelolaan SPP bulanan, uang pangkal, dan anggaran kegiatan berbasis rekening virtual perbankan syariah dengan audit berkala kepada yayasan dan wali murid."
  },
  {
    id: "sarpras",
    aspect: "Administrasi Sarpras",
    implementation: "Pendataan aset berkala dan jadwal perawatan fasilitas terpantau rutin.",
    badge: "Pemeliharaan Preventif",
    details: "Inventarisasi 18 ruang kelas ber-AC, perangkat laboratorium komputer, laboratorium sains, dan masjid sekolah dipantau dengan jadwal maintenance berkala."
  }
];

export const ADMIN_ANALYSIS = {
  efficiency: "Penggunaan Sistem Informasi Manajemen Sekolah (SIMS) mempermudah rekapitulasi presensi, data akademis, dan integrasi data nasional Dapodik.",
  recommendation: "Perlu peningkatan otomatisasi layanan administratif keikutsertaan wali murid melalui aplikasi mobile terpadu di masa depan.",
  qualification: "Kualifikasi Utama SDM: Seluruh pendidik diwajibkan memiliki kemampuan membaca Al-Qur'an secara tartil serta mampu menjadi teladan akhlak (uswatun hasanah) bagi seluruh peserta didik."
};

export const EXCELLENCE_PROGRAMS: ExcellenceProgram[] = [
  {
    id: "prog-1",
    number: "01",
    title: "Tahfidz Al-Qur'an",
    shortDesc: "Program target hafalan juz tertentu yang dirancang berjenjang dari kelas I hingga VI.",
    fullDesc: "Target hafalan terstruktur mencakup Juz 30, Juz 29, dan juz pilihan. Siswa dibimbing dengan kartu mutaba'ah harian, tasmi' berkala, dan munaqasyah hafalan pada akhir tahun ajaran.",
    category: "quran",
    keyImpact: "Kemandirian hafalan Al-Qur'an secara tartil sejak usia dini"
  },
  {
    id: "prog-2",
    number: "02",
    title: "Pembelajaran Metode UMMI",
    shortDesc: "Metode standar nasional membaca Al-Qur'an secara mudah, cepat, dan makhraj yang benar.",
    fullDesc: "Didukung 8 guru pengajar yang telah tersertifikasi resmi Metode UMMI, menjamin standardisasi makharijul huruf, tajwid praktis, dan lagu tartil bagi seluruh peserta didik.",
    category: "quran",
    keyImpact: "Standar ketepatan membaca Al-Qur'an berlisensi nasional"
  },
  {
    id: "prog-3",
    number: "03",
    title: "Terjemah Al-Qur'an",
    shortDesc: "Pemahaman dasar makna ayat-ayat Al-Qur'an untuk menanamkan isi kandungan secara langsung.",
    fullDesc: "Menghubungkan bacaan tartil dengan pemahaman bahasa Arab sederhana dan hikmah ayat, sehingga Al-Qur'an hadir sebagai pedoman tingkah laku nyata dalam kehidupan harian.",
    category: "quran",
    keyImpact: "Internalisasi nilai dan penghayatan makna kalam Ilahi"
  },
  {
    id: "prog-4",
    number: "04",
    title: "Ekstrakurikuler Wajib & Pilihan",
    shortDesc: "Pembinaan minat bakat multitalenta di bidang kepanduan, olahraga, seni, dan teknologi.",
    fullDesc: "Menyediakan 7 bidang pilihan unggulan: Pramuka (Wajib), Silat, Futsal, Panahan, Robotik, Seni Musik Religius, dan English Club untuk mengasah kecerdasan kinestetik dan linguistik.",
    category: "talent",
    keyImpact: "Eksplorasi bakat komprehensif dari sains robotik hingga olahraga sunnah"
  },
  {
    id: "prog-5",
    number: "05",
    title: "Student Day",
    shortDesc: "Wadah penampilan bakat, kreativitas, dan rasa percaya diri siswa yang diadakan secara berkala.",
    fullDesc: "Panggung apresiasi ekspresi seni, pidato dwi-bahasa (Inggris & Arab), pameran sains, dan unjuk kreativitas proyek kelas yang disaksikan sesama teman dan orang tua.",
    category: "talent",
    keyImpact: "Membangun kepercayaan diri publik dan jiwa ekspresif positif"
  },
  {
    id: "prog-6",
    number: "06",
    title: "Malam Bina Taqwa (Mabit)",
    shortDesc: "Kegiatan menginap di sekolah untuk penguatan ibadah mandiri dan karakter kepemimpinan.",
    fullDesc: "Diisi dengan qiyamul lail (shalat tahajud berjamaah), muhasabah diri, kajian adab pertemanan, dan shalat subuh berjamaah yang melatih kemandirian tanpa orang tua.",
    category: "character",
    keyImpact: "Pembentukan mental spiritual tangguh dan kedisiplinan ibadah"
  },
  {
    id: "prog-7",
    number: "07",
    title: "Program Guru Tamu",
    shortDesc: "Menghadirkan praktisi, profesional, atau tokoh ahli dari luar untuk memperluas wawasan praktis.",
    fullDesc: "Mengundang dokter, insinyur teknologi, wirausahawan muslim, dosen perguruan tinggi Malang, dan seniman untuk membagikan pengalaman nyata dunia profesional kepada siswa.",
    category: "academic",
    keyImpact: "Wawasan karier kontekstual dan inspirasi dari praktisi ahli"
  },
  {
    id: "prog-8",
    number: "08",
    title: "Kunjungan Edukasi (Field Trip)",
    shortDesc: "Pembelajaran di luar kelas melalui kunjungan ke museum, balai penelitian, dan instansi terkait.",
    fullDesc: "Menjadikan lingkungan luar sebagai laboratorium alam hidup melalui kunjungan terarah ke laboratorium sains pertanian, museum sejarah, stasiun BMKG, dan sentra wirausaha lokal.",
    category: "academic",
    keyImpact: "Belajar kontekstual di luar dinding kelas (experiential learning)"
  },
  {
    id: "prog-9",
    number: "09",
    title: "Outbond & Character Building",
    shortDesc: "Kegiatan luar ruang harian/tahunan melatih kerja sama tim, keberanian, dan ketahanan fisik-mental.",
    fullDesc: "Melalui permainan dinamika kelompok di alam terbuka, siswa dilatih memecahkan tantangan bersama, empati antar teman, dan ketangguhan mengatasi rintangan fisik secara sportif.",
    category: "character",
    keyImpact: "Resiliensi mental, kekompakan sosial, dan keberanian eksploratif"
  }
];

export const PROGRAM_ANALYSIS = [
  {
    title: "Keseimbangan Kognitif dan Karakter",
    body: "Kombinasi program keagamaan (Tahfidz, Metode UMMI) dan pengasahan bakat (Ekstrakurikuler, Student Day) memberikan ruang tumbuh yang selaras antara kebutuhan spiritual, emosional, dan akademis."
  },
  {
    title: "Pengalaman Belajar Kontekstual",
    body: "Kunjungan Edukasi dan Guru Tamu menjadi jembatan antara teori di kelas dengan konteks dunia nyata, membekali siswa dengan pemahaman multidimensi."
  }
];

export const FACILITIES: Facility[] = [
  {
    id: "fac-1",
    name: "Ruang Kelas (Ber-AC & LCD)",
    units: 18,
    condition: "Sangat Baik",
    usage: "Proses belajar mengajar harian interaktif ramah anak dengan media multimedia modern.",
    category: "academic"
  },
  {
    id: "fac-2",
    name: "Masjid / Musholla Utama",
    units: 1,
    condition: "Sangat Baik",
    usage: "Shalat berjamaah dhuhur & ashar, pembiasaan ibadah harian, dan halaqah Tahfidz.",
    category: "spiritual"
  },
  {
    id: "fac-3",
    name: "Laboratorium Komputer & IT",
    units: 1,
    condition: "Baik",
    usage: "Pembelajaran literasi digital, coding robotik dasar, dan asesmen berbasis komputer (ANBK).",
    category: "academic"
  },
  {
    id: "fac-4",
    name: "Laboratorium Sains (IPA)",
    units: 1,
    condition: "Baik",
    usage: "Praktikum observasi biologi, eksperimen ilmiah dasar, dan pengenalan konsep fisika terapan.",
    category: "academic"
  },
  {
    id: "fac-5",
    name: "Perpustakaan Digital & Fisik",
    units: 1,
    condition: "Sangat Baik",
    usage: "Layanan literasi buku referensi keislaman, fiksi mendidik, dan akses katalog buku digital.",
    category: "academic"
  },
  {
    id: "fac-6",
    name: "Lapangan Olahraga Multifungsi",
    units: 1,
    condition: "Baik",
    usage: "Sarana olahraga siswa (futsal, basket, panahan tradisional), senam pagi, dan upacara bendera.",
    category: "sports"
  },
  {
    id: "fac-7",
    name: "Apotek Hidup / UKS",
    units: 1,
    condition: "Baik",
    usage: "Penanganan pertama kesehatan siswa, edukasi tanaman obat herbal, dan pemeriksaan dokter berkala.",
    category: "health_service"
  },
  {
    id: "fac-8",
    name: "Kantin Sehat & Halal",
    units: 1,
    condition: "Sangat Baik",
    usage: "Penyediaan makanan dan minuman higienis, bergizi seimbang, dan terbebas dari bahan berbahaya sintetis.",
    category: "health_service"
  }
];

export const FACILITY_ANALYSIS = [
  {
    title: "Dukungan Teknologi Terintegrasi",
    body: "Keberadaan sarana berteknologi (LCD di 18 kelas, AC, Lab IT, Perpustakaan Digital) menunjang efektivitas metode pembelajaran modern abad ke-21."
  },
  {
    title: "Kelayakan Lingkungan Ramah Anak",
    body: "Kondisi seluruh fasilitas terpelihara dengan sangat baik pada lahan ± 3.500 m², menciptakan iklim belajar yang aman, bersih, dan menentramkan jiwa."
  }
];

export const PPDB_DATA = {
  pathways: [
    {
      id: "regular",
      title: "Jalur Reguler",
      desc: "Jalur penerimaan umum bagi calon siswa dengan penekanan pada kesiapan psikologis dan sosialisasi dasar jenjang sekolah dasar.",
      criteria: "Pendaftaran terbuka bagi calon murid dengan kriteria usia minimal sesuai regulasi pendidikan dasar."
    },
    {
      id: "prestasi",
      title: "Jalur Prestasi",
      desc: "Apresiasi bagi calon peserta didik yang memiliki prestasi di bidang keagamaan (Hafalan Juz 30), sains, seni, maupun olahraga.",
      criteria: "Verifikasi portofolio sertifikat kejuaraan atau tes tasmi' hafalan langsung bersama tim penguji Al-Qur'an."
    },
    {
      id: "kemitraan",
      title: "Jalur Kemitraan",
      desc: "Jalur sinergi institusional yang diperuntukkan bagi instansi mitra kerja sama, alumni keluarga besar, dan civitas akademika yayasan.",
      criteria: "Rekomendasi tertulis lembaga mitra yang terverifikasi legalitas kerja samanya dengan Yayasan As-Salam."
    }
  ],
  steps: [
    {
      step: 1,
      title: "Pendaftaran Administrasi",
      channel: "Online via SIMS atau Offline di Sekretariat TU",
      detail: "Pengisian formulir identitas calon peserta didik, pengunggahan dokumen legalitas (Akta Kelahiran, Kartu Keluarga), dan verifikasi kelengkapan berkas."
    },
    {
      step: 2,
      title: "Pemetaan Kesiapan Belajar",
      channel: "Diagnostic Assessment Ramah Anak",
      detail: "Bukan tes masuk baca-tulis-hitung yang memberatkan! Pendekatan observasi psikomotorik, kematangan motorik halus/kasar, serta kesiapan sosial-emosional dalam suasana bermain gembira."
    },
    {
      step: 3,
      title: "Wawancara Orang Tua / Wali",
      channel: "Sesi Dialog Komprehensif Satu Lawan Satu",
      detail: "Penyelarasan visi pendidikan antara pihak sekolah dan rumah tangga untuk memastikan keberlanjutan pembinaan karakter anak selama 6 tahun masa studi."
    }
  ],
  financialAdmin: {
    title: "Administrasi Keuangan Terintegrasi Perbankan Syariah",
    summary: "Sistem pembayaran SPP bulanan, uang pangkal, dan biaya kegiatan dikelola secara tertib, transparan, dan akuntabel melalui perbankan syariah kerja sama sekolah.",
    features: [
      "Virtual Account (VA) khusus untuk setiap siswa guna kemudahan pelunasan SPP",
      "Pencatatan mutasi otomatis yang langsung terhubung ke Sistem Informasi Manajemen Sekolah (SIMS)",
      "Laporan rekonsiliasi keuangan transparan yang dilaporkan berkala kepada Yayasan dan Komite Sekolah"
    ]
  }
};

export const OFFICIAL_LINKS = [
  {
    label: "Situs Resmi Sekolah",
    target: "SD Islam As-Salam Malang",
    desc: "Portal informasi resmi dan publikasi kegiatan sekolah",
    url: "https://sdislamassalammalang.sch.id"
  },
  {
    label: "Data Pokok Pendidikan (Dapodik)",
    target: "Direktorat Jenderal PAUD, Dikdas, dan Dikmen - Kemendikbudristek",
    desc: "Sistem pendataan nasional Kementerian Pendidikan Republik Indonesia",
    url: "https://dapodik.kemdikbud.go.id"
  },
  {
    label: "Kementerian Agama RI",
    target: "Direktorat Pendidikan Agama Islam",
    desc: "Standarisasi kurikulum keagamaan dan pembinaan guru PAI",
    url: "https://pendis.kemenag.go.id"
  }
];

export const REPORT_CHAPTERS = [
  { id: "chapter-01", num: "01", title: "Cinematic Introduction", label: "Cover" },
  { id: "chapter-02", num: "02", title: "School at a Glance", label: "Statistik" },
  { id: "chapter-03", num: "03", title: "Identity & History", label: "Profil & Sejarah" },
  { id: "chapter-04", num: "04", title: "Vision & Mission", label: "Visi & Misi" },
  { id: "chapter-05", num: "05", title: "Organizational Structure", label: "Struktur Organisasi" },
  { id: "chapter-06", num: "06", title: "Administration & HR", label: "Tata Usaha & SDM" },
  { id: "chapter-07", num: "07", title: "Excellence Programs", label: "9 Program Unggulan" },
  { id: "chapter-08", num: "08", title: "Facilities & Infrastructure", label: "Sarana & Prasarana" },
  { id: "chapter-09", num: "09", title: "Student Admission (PPDB)", label: "PPDB & Keuangan" },
  { id: "chapter-10", num: "10", title: "Closing", label: "Penutup" }
];
