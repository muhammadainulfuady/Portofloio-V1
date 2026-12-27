import type {
  CertificateItem,
  ExperienceItem,
  ProfileInfo,
  ProjectItem,
  SkillGroup,
} from "../types/portfolio";

export const profileData: ProfileInfo = {
  name: "Muhammad Ainul Fuady",
  handle: "~/ainulfuady404",
  role: "Backend Developer",
  tagline:
    "Membangun backend API dengan Go dan Laravel, aplikasi web React, serta model klasifikasi data menggunakan Python.",
  location: "Gresik, Jawa Timur",
  availability:
    "Terbuka untuk magang, proyek freelance, dan kolaborasi pengembangan web.",
  email: "ainulfuadi1234@gmail.com",
  whatsappNumber: "6285808406486",
  whatsappDisplay: "+62 85 808 406 486",
  githubUrl: "https://github.com/muhammadainulfuady",
  photoUrl: "/images/profile-cutout.webp",
  cvUrl: "/CV_Muhammad_Ainul_Fuady_Backend_Developer.pdf",
  aboutParagraphs: [
    "Saya mahasiswa S1 Teknik Informatika di Universitas Trunojoyo Madura. Fokus utama saya ada di pengembangan backend dan aplikasi web, mulai dari perancangan REST API, pengelolaan database MySQL, hingga pembuatan antarmuka dengan Laravel dan React.",
    "Di luar pengembangan web, saya juga mengerjakan proyek machine learning berbasis Python menggunakan alur CRISP-DM, seperti klasifikasi citra dan audio sampai tahap deployment ke web.",
    "Saat ini saya aktif sebagai asisten laboratorium yang mengajar praktikum Pengembangan Aplikasi Web (PHP dan MySQL), serta pernah bergabung di divisi Penelitian dan Pengembangan UKMFT-ITC.",
  ],
  terminalSummary: {
    domisili: "Gresik, Jawa Timur",
    fokus: "Backend, Fullstack & Data",
    status: "available",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Bahasa Pemrograman",
    items: [
      { name: "PHP", icon: "/icons/tech/php.svg" },
      { name: "Golang", icon: "/icons/tech/golang.svg" },
      { name: "JavaScript", icon: "/icons/tech/javascript.svg" },
      { name: "TypeScript", icon: "/icons/tech/typescript.svg" },
      { name: "Python", icon: "/icons/tech/python.svg" },
    ],
  },
  {
    title: "Framework & Library",
    items: [
      { name: "Laravel", icon: "/icons/tech/laravel.svg" },
      { name: "Gin", icon: "/icons/tech/gin.svg" },
      { name: "React.js", icon: "/icons/tech/react.svg" },
      { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.svg" },
      { name: "Node.js", icon: "/icons/tech/nodejs.svg" },
    ],
  },
  {
    title: "Database",
    items: [{ name: "MySQL", icon: "/icons/tech/mysql.svg" }],
  },
  {
    title: "DevOps",
    items: [
      { name: "Railway" },
      { name: "Docker" },
      { name: "TiDB" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "/icons/tech/git.svg" },
      { name: "GitHub" },
      { name: "Postman", icon: "/icons/tech/postman.svg" },
      { name: "Jupyter Notebook" },
      { name: "Cisco Networking", icon: "/icons/tech/cisco.svg" },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "gofinance",
    title: "GoFinance (Keuangan Harian)",
    monogram: "GF",
    category: "Website",
    description:
      "Aplikasi pencatatan keuangan harian yang memisahkan Saldo Utama, Jatah Harian (agar tidak minus), dan Tabungan, lengkap dengan tutup hari otomatis pukul 00:00. Backend ditulis dengan Go (transaksi SQL ACID dan JWT) di Railway, frontend React di Vercel, serta database TiDB Cloud.",
    techStack: ["Go", "React 19", "TypeScript", "MySQL / TiDB", "Docker"],
    githubUrl: "https://github.com/muhammadainulfuady/GoFinance",
    liveUrl: "https://gofinance.karyaku.art",
    previews: {
      desktop: "/images/projects/gofinance-desktop.webp",
      desktopWidth: 1440,
      desktopHeight: 900,
      alt: "Tampilan dashboard desktop GoFinance yang menampilkan Saldo Utama, Tabungan, Jatah Hari Ini, dan Timeline Aktivitas",
    },
  },
  {
    id: "elektronik-modern",
    title: "Elektronik Modern (E-Commerce)",
    monogram: "EM",
    category: "Website",
    description:
      "Toko online produk elektronik berbasis Laravel 13 dan Tailwind CSS 4 dengan tiga peran pengguna (Admin, Owner, Customer) serta pengecekan alamat wilayah Indonesia secara real-time.",
    techStack: ["PHP", "Laravel 13", "Tailwind CSS 4", "Blade", "MySQL"],
    githubUrl: "https://github.com/muhammadainulfuady/elektronik-modern",
    liveUrl: "https://elektronik-modern-production.up.railway.app",
  },
  {
    id: "toko-rejeki-moro",
    title: "Toko Rejeki Moro (E-Commerce UMKM)",
    monogram: "RM",
    category: "Website",
    description:
      "Web toko online UMKM dengan frontend React + Vite dan REST API PHP Native dalam kontainer Docker, terhubung ke pembayaran QRIS lewat webhook Midtrans dan berjalan di Vercel serta Railway.",
    techStack: ["React.js", "PHP Native API", "MySQL", "Docker", "Vercel & Railway"],
    githubUrl: "https://github.com/muhammadainulfuady/Toko-Rejeki-Moro",
    liveUrl: "https://toko-rejeki-moro.vercel.app",
    previews: {
      desktop: "/images/projects/toko-rejeki-moro-desktop.webp",
      desktopWidth: 1440,
      desktopHeight: 900,
      alt: "Tampilan beranda desktop Toko Rejeki Moro dengan banner utama, kategori sembako, dan pencarian barang",
    },
  },
  {
    id: "project-image-classification",
    title: "Klasifikasi Kerapian Sandal & Sepatu",
    monogram: "KS",
    category: "Machine Learning",
    description:
      "Aplikasi klasifikasi kerapian sandal dan sepatu (Rapi vs Berantakan) secara realtime melalui kamera atau unggah foto, memakai alur CRISP-DM dan Ensemble Learning dari 18 fitur citra.",
    techStack: ["Python", "Jupyter Notebook", "CRISP-DM", "Ensemble Learning"],
    githubUrl:
      "https://github.com/muhammadainulfuady/ProjectImageClasification",
    liveUrl: "https://citra4b.proyeksainsdata.my.id",
    previews: {
      desktop: "/images/projects/klasifikasi-kerapian-sandal-desktop.webp",
      desktopWidth: 1440,
      desktopHeight: 900,
      alt: "Tampilan aplikasi web Klasifikasi Kerapian Sandal dan Sepatu dengan fitur live streaming kamera dan panel analisis model",
    },
  },
  {
    id: "audio-classification",
    title: "Voice Authenticity Detector",
    monogram: "VA",
    category: "Machine Learning",
    description:
      "Pendeteksi keaslian audio untuk membedakan rekaman suara manusia asli dan suara buatan AI menggunakan alur CRISP-DM dan model 1D-CNN.",
    techStack: ["Python", "Jupyter Notebook", "1D-CNN", "Deep Learning"],
    githubUrl: "https://github.com/muhammadainulfuady/AudioClasification",
    liveUrl: "https://suara4b.proyeksainsdata.my.id",
    previews: {
      desktop: "/images/projects/voice-authenticity-detector-desktop.webp",
      desktopWidth: 1440,
      desktopHeight: 900,
      alt: "Tampilan aplikasi web Voice Authenticity Detector untuk unggah berkas suara dan pengujian sampel dataset CNN",
    },
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    id: "warga-lab",
    type: "Mengajar",
    role: "Warga Laboratorium (Asisten Laboratorium)",
    organization: "Jurusan Teknik Informatika - UTM",
    period: "2026 - Sekarang",
    highlights: [
      "Menjaga operasional laboratorium dan menyusun jadwal praktikum mahasiswa.",
      "Mengajar praktikum Pengembangan Aplikasi Web dengan materi PHP dan MySQL.",
    ],
  },
  {
    id: "ukmft-itc-litbang",
    type: "Organisasi",
    role: "Staff Penelitian dan Pengembangan",
    organization: "UKMFT-ITC Universitas Trunojoyo Madura",
    period: "Januari 2025 - Desember 2025",
    highlights: [
      "Menjalankan 4 program kerja divisi Penelitian dan Pengembangan selama periode 2025.",
      "Membangun website resmi acara Technotainment 2025 dengan PHP dan Laravel.",
      "Mengumpulkan info lomba TI, membedah materi teknis bersama anggota, dan mendampingi Study Club.",
    ],
    photos: [
      {
        src: "/images/organisasi/pengurus-2025.webp",
        caption: "Pelantikan & Rapat Kerja Pengurus UKMFT-ITC 2025",
        focus: "center",
      },
      {
        src: "/images/organisasi/divisi-litbang.webp",
        caption: "Tim Divisi Penelitian dan Pengembangan UKMFT-ITC",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-charity-2025.webp",
        caption: "Sekretaris Pelaksana Charity UKMFT-ITC 2025",
        focus: "top",
      },
    ],
  },
  {
    id: "it-support-sisi",
    type: "Kerja",
    role: "IT Support Intern",
    organization: "PT Sinergi Informatika Semen Indonesia",
    period: "Januari 2023 - Maret 2023",
    highlights: [
      "Menangani perbaikan perangkat keras, perangkat lunak, dan gangguan jaringan harian.",
      "Merawat jaringan lokal kantor serta memasang sistem operasi dan aplikasi kerja.",
    ],
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: "nvidia-rag",
    title: "Building RAG Agents with LLMs",
    issuer: "NVIDIA (Certificate of Competency)",
    date: "November 2026",
    category: "Teknis Utama",
    credentialId: "2wUFZMmFTea20OBxXEwXKg",
    previewUrl: "/certificates/nvidia-rag.webp",
  },
  {
    id: "cisco-ccna",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy - UTM",
    date: "Desember 2025",
    category: "Teknis Utama",
    previewUrl: "/certificates/cisco-ccna.webp",
  },
  {
    id: "dicoding-web",
    title: "Belajar Dasar Pemrograman Web (41 Jam)",
    issuer: "Dicoding Indonesia",
    date: "Juli 2025 (Berlaku s/d Juli 2028)",
    category: "Teknis Utama",
    credentialId: "0LZ05D273X65",
    previewUrl: "/certificates/dicoding-web.webp",
  },
  {
    id: "cisco-python",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy / Python Institute",
    date: "Oktober 2024",
    category: "Teknis Utama",
    previewUrl: "/certificates/cisco-python.webp",
  },
  {
    id: "gdgoc-techverse-backend",
    title: "TECH VERSE - Backend Track Participant",
    issuer: "GDGoC Universitas Trunojoyo Madura",
    date: "12 September 2026",
    category: "Komunitas (GDGoC)",
    previewUrl: "/certificates/gdgoc-techverse-backend.webp",
  },
  {
    id: "gdgoc-techverse-frontend",
    title: "TECH VERSE - Frontend Track Participant",
    issuer: "GDGoC Universitas Trunojoyo Madura",
    date: "11 September 2026",
    category: "Komunitas (GDGoC)",
    previewUrl: "/certificates/gdgoc-techverse-frontend.webp",
  },
  {
    id: "gdgoc-techverse-android",
    title: "TECH VERSE - Android Track Participant",
    issuer: "GDGoC Universitas Trunojoyo Madura",
    date: "18 September 2026",
    category: "Komunitas (GDGoC)",
    previewUrl: "/certificates/gdgoc-techverse-android.webp",
  },
  {
    id: "gdgoc-techverse-data",
    title: "TECH VERSE - Data Track Participant",
    issuer: "GDGoC Universitas Trunojoyo Madura",
    date: "19 September 2026",
    category: "Komunitas (GDGoC)",
    previewUrl: "/certificates/gdgoc-techverse-data.webp",
  },
  {
    id: "gdgoc-malang",
    title: "Tech Talk: Transforming Education Through AI",
    issuer: "GDGoC Universitas Negeri Malang",
    date: "Desember 2024",
    category: "Komunitas (GDGoC)",
    previewUrl: "/certificates/gdgoc-malang.webp",
  },
  {
    id: "ukmft-pengurus",
    title: "Pengurus UKMFT-ITC - Staff Divisi Penelitian dan Pengembangan",
    issuer: "UKMFT-ITC Universitas Trunojoyo Madura",
    date: "Masa Bakti 2025",
    category: "Organisasi & Workshop",
    credentialId: "B/2419/UN46.3.4/KM.04.00/2026",
    previewUrl: "/certificates/ukmft-pengurus.webp",
  },
  {
    id: "workshop-figma",
    title: "Workshop WargaLab 2025: Figma Mastery",
    issuer: "WargaLab Teknik Informatika UTM",
    date: "November 2025",
    category: "Organisasi & Workshop",
    previewUrl: "/certificates/workshop-figma.webp",
  },
  {
    id: "webinar-fast",
    title: "Webinar FAST: Membangun Produk Berbasis Kebutuhan Sosial Dengan AI",
    issuer: "HIMATIF Universitas Trunojoyo Madura",
    date: "2025",
    category: "Organisasi & Workshop",
    previewUrl: "/certificates/webinar-fast.webp",
  },
  {
    id: "panitia-technotainment",
    title: "Panitia Acara TECHNOTAINMENT 2025",
    issuer: "UKMFT-ITC UTM",
    date: "September 2025",
    category: "Organisasi & Workshop",
    previewUrl: "/certificates/panitia-technotainment.webp",
  },
  {
    id: "panitia-infinite-2025",
    title: "Panitia Acara INFINITE 2025",
    issuer: "UKMFT-ITC UTM",
    date: "Oktober 2025",
    category: "Organisasi & Workshop",
    previewUrl: "/certificates/panitia-infinite-2025.webp",
  },
  {
    id: "panitia-study-club",
    title: "Panitia Pelaksana Study Club 2025",
    issuer: "UKMFT-ITC UTM",
    date: "November 2025",
    category: "Organisasi & Workshop",
    previewUrl: "/certificates/panitia-study-club.webp",
  },
  {
    id: "panitia-kongres",
    title: "Panitia Kongres XXIII UKMFT-ITC 2025",
    issuer: "UKMFT-ITC UTM",
    date: "Desember 2025",
    category: "Organisasi & Workshop",
    previewUrl: "/certificates/panitia-kongres.webp",
  },
  {
    id: "lomba-vibe-code",
    title: "Lomba VIBE CODE 2026",
    issuer: "UKM TRIPLE-C Universitas Trunojoyo Madura",
    date: "September 2026",
    category: "Lomba & Kompetisi",
    previewUrl: "/certificates/lomba-vibe-code.webp",
  },
];
