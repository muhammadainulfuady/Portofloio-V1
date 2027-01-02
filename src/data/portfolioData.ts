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
    items: [{ name: "Railway" }, { name: "Docker" }, { name: "TiDB" }],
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
    id: "karyakutools",
    title: "KaryakuTools (7 Utilitas Web Harian)",
    monogram: "KT",
    category: "Website",
    description:
      "Platform utilitas web gratis tanpa login yang menyatukan 7 alat harian: Short URL Custom, TikTok & CapCut Video Downloader (tanpa watermark), Hapus Background Foto AI (ONNX Web), Video ke MP3 (FFmpeg.wasm), Realtime QR Code, dan Generator Kata Sandi. Empat alat diproses langsung di browser tanpa unggah file, sedangkan backend API berjalan dengan Node.js 22, Hono, MongoDB Atlas, yt-dlp, dan ffmpeg di Railway Docker bersama frontend React 19 di Vercel.",
    techStack: [
      "React 19",
      "TypeScript",
      "Node.js & Hono",
      "MongoDB",
      "FFmpeg.wasm & ONNX",
      "Docker",
    ],
    githubUrl: "https://github.com/muhammadainulfuady/KaryakuTools",
    liveUrl: "https://tools.karyaku.art",
    previews: {
      desktop: "/images/projects/karyakutools-desktop.webp",
      desktopWidth: 1440,
      desktopHeight: 900,
      alt: "Tampilan beranda desktop KaryakuTools yang menampilkan 7 utilitas harian: TikTok, CapCut, Short URL, Remove Background, Video to MP3, QR Code, dan Password",
    },
  },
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
      "Toko online produk elektronik berbasis Laravel 13 dan Tailwind CSS 4 dengan tiga peran pengguna (Admin, Owner, Customer) serta pengecekan alamat wilayah Indonesia secara real-time, berjalan di Railway.",
    techStack: ["PHP", "Laravel 13", "Tailwind CSS 4", "Blade", "MySQL"],
    githubUrl: "https://github.com/muhammadainulfuady/elektronik-modern",
    liveUrl: "https://elektronik-pm.up.railway.app",
    previews: {
      desktop: "/images/projects/elektronik-modern-desktop.webp",
      desktopWidth: 1440,
      desktopHeight: 900,
      alt: "Tampilan beranda desktop Elektronik Modern yang menampilkan hero toko elektronik, pencarian produk, statistik katalog, dan merek terpercaya",
    },
  },
  {
    id: "toko-rejeki-moro",
    title: "Toko Rejeki Moro (E-Commerce UMKM)",
    monogram: "RM",
    category: "Website",
    description:
      "Web toko online UMKM dengan frontend React + Vite dan REST API PHP Native dalam kontainer Docker, terhubung ke pembayaran QRIS lewat webhook Midtrans dan berjalan di Vercel serta Railway.",
    techStack: [
      "React.js",
      "PHP Native API",
      "MySQL",
      "Docker",
      "Vercel & Railway",
    ],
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

/**
 * Daftar pengalaman kerja, mengajar, dan organisasi.
 * Anda bebas mengubah teks `type` (tag), `summary` (penjelasan detail), maupun tahapan `roadmap` langsung di sini.
 */
export const experiencesData: ExperienceItem[] = [
  {
    id: "warga-lab",
    type: "Anggota",
    role: "Warga Laboratorium (Asisten Laboratorium)",
    organization: "Jurusan Teknik Informatika - UTM",
    period: "2026 - Sekarang",
    summary:
      "Berperan sebagai asisten laboratorium di lingkungan Jurusan Teknik Informatika Universitas Trunojoyo Madura. Tugas utamanya mencakup pengelolaan operasional ruang praktikum, penyusunan jadwal, serta pendampingan langsung mahasiswa pada mata kuliah praktikum Pengembangan Aplikasi Web berbasis PHP dan MySQL.",
    highlights: [
      "Menjaga operasional laboratorium dan menyusun jadwal praktikum mahasiswa.",
      "Mengajar praktikum Pengembangan Aplikasi Web dengan materi PHP dan MySQL.",
    ],
    tools: ["PHP", "MySQL", "HTML & CSS", "Git"],
    roadmap: [
      {
        phase: "Tahap 1 · Persiapan",
        title: "Penataan Operasional & Jadwal Praktikum",
        description:
          "Menyusun jadwal pelaksanaan praktikum mahasiswa dan memastikan perangkat serta lingkungan kerja laboratorium siap digunakan sebelum kelas dimulai.",
        status: "Selesai",
      },
      {
        phase: "Tahap 2 · Pengajaran",
        title: "Asistensi Praktikum Pengembangan Aplikasi Web",
        description:
          "Membimbing mahasiswa dalam membangun aplikasi web menggunakan PHP dan database MySQL, mulai dari perancangan tabel hingga implementasi fitur CRUD.",
        status: "Selesai",
      },
      {
        phase: "Tahap 3 · Pendampingan",
        title: "Evaluasi Modul & Sesi Debugging",
        description:
          "Memberikan umpan balik atas pengerjaan modul praktikum serta mendampingi sesi tanya jawab dan perbaikan bug selama jam laboratorium.",
        status: "Selesai",
      },
    ],
    photos: [
      {
        src: "/images/wargalab/wargalab-diskusi-lab.webp",
        caption:
          "Mengatur Jadwal Praktikum dan Diskusi Materi Bersama Wargalab",
        focus: "center",
      },
      {
        src: "/images/wargalab/wargalab-bersama-pembina.webp",
        caption: "Kegiatan bersama Koordinator Laboratorium",
        focus: "center",
      },

      {
        src: "/images/wargalab/wargalab-lab-bersama.webp",
        caption: "Meetup & Perkenalan Anggota Baru Wargalab TI & SI",
        focus: "center",
      },
      {
        src: "/images/wargalab/wargalab-praktikum-kelas-1.webp",
        caption: "Dokumentasi Praktikum Pengembangan Aplikasi Web Kelas IF 3D",
        focus: "center",
      },
      {
        src: "/images/wargalab/wargalab-praktikum-kelas-2.webp",
        caption: "Dokumentasi Praktikum Pengembangan Aplikasi Web Kelas IF 3F",
        focus: "center",
      },
      {
        src: "/images/wargalab/wargalab-gathering.webp",
        caption: "Wargalab Gathering Asisten Laboratorium TI & SI",
        focus: "center",
      },
      {
        src: "/images/wargalab/wargalab-sesi-lab.webp",
        caption: "Evaluasi akhir selama kegiatan praktikum di laboratorium",
        focus: "center",
      },
    ],
  },
  {
    id: "ukmft-itc-litbang",
    type: "Organisasi",
    role: "Staff Penelitian dan Pengembangan",
    organization: "UKMFT-ITC Universitas Trunojoyo Madura",
    period: "Januari 2025 - Desember 2025",
    summary:
      "Aktif sebagai pengurus di divisi Penelitian dan Pengembangan (Litbang) UKMFT-ITC selama satu periode kepengurusan penuh. Fokus kontribusi meliputi eksekusi program kerja pengembangan minat teknis anggota, pembangunan website resmi acara tahunan Technotainment 2025, serta partisipasi dalam kepanitiaan kegiatan organisasi.",
    highlights: [
      "Menjalankan 4 program kerja divisi Penelitian dan Pengembangan selama periode 2025.",
      "Membangun website resmi acara Technotainment 2025 dengan PHP dan Laravel.",
      "Mengumpulkan info lomba TI, membedah materi teknis bersama anggota, dan mendampingi Study Club.",
    ],
    tools: ["PHP", "Laravel", "MySQL", "Git"],
    roadmap: [
      {
        phase: "Januari 2025",
        title: "Pelantikan & Rapat Kerja Pengurus",
        description:
          "Mengikuti pelantikan pengurus UKMFT-ITC 2025 serta merumuskan rencana pelaksanaan 4 program kerja divisi Penelitian dan Pengembangan.",
        status: "Selesai",
      },
      {
        phase: "2025 · Program Rutin",
        title: "Study Club & Kurasi Informasi Lomba TI",
        description:
          "Mengumpulkan info kompetisi teknologi informasi, membedah materi teknis bersama anggota, dan mendampingi sesi Study Club secara berkala.",
        status: "Selesai",
      },
      {
        phase: "2025 · Pengembangan Web",
        title: "Pembangunan Website Technotainment 2025",
        description:
          "Merancang dan membangun website resmi acara Technotainment 2025 menggunakan PHP dan Laravel untuk mendukung publikasi dan operasional kegiatan.",
        status: "Selesai",
      },
      {
        phase: "2025 · Kepanitiaan",
        title: "Sekretaris Pelaksana Charity UKMFT-ITC 2025",
        description:
          "Menangani administrasi, pencatatan, dan koordinasi teknis panitia selama pelaksanaan agenda sosial Charity UKMFT-ITC 2025.",
        status: "Selesai",
      },
    ],
    photos: [
      {
        src: "/images/organisasi/pengurus-2025.webp",
        caption: "Pelantikan & Rapat Kerja Pengurus UKMFT-ITC 2025",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-pdh-pengurus.webp",
        caption: "Foto Resmi Pengurus UKMFT-ITC 2025 Setelah Pelantikan",
        focus: "center",
      },
      {
        src: "/images/organisasi/divisi-litbang.webp",
        caption: "Tim Divisi Penelitian dan Pengembangan UKMFT-ITC",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-litbang-koridor.webp",
        caption:
          "Foto Pengurus Tim Divisi Penelitian dan Pengembangan UKMFT-ITC 2025",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-charity-2025.webp",
        caption: "Sekretaris Pelaksana Charity UKMFT-ITC 2025",
        focus: "top",
      },
      {
        src: "/images/organisasi/itc-diskusi-taman-1.webp",
        caption: "Kebersamaan Tim Divisi Litbang di Area Kampus",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-diskusi-taman-2.webp",
        caption: "Dokumentasi Anggota Divisi Litbang UKMFT-ITC",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-kumpul-pengurus.webp",
        caption: "Meetup dan perkenalan calon pengurus UKMFT-ITC",
        focus: "center",
      },
      {
        src: "/images/organisasi/itc-rapat-internal.webp",
        caption:
          "Pemaparan Program Kerja Divisi Penelitian dan Pengembangan UKMFT-ITC",
        focus: "center",
      },
    ],
  },
  {
    id: "it-support-sisi",
    type: "Kerja",
    role: "IT Support Intern",
    organization: "PT Sinergi Informatika Semen Indonesia",
    period: "Januari 2023 - Maret 2023",
    summary:
      "Menjalani kerja praktik di bidang IT Support yang berfokus pada pemeliharaan perangkat kerja harian dan jaringan lokal kantor. Pengalaman ini melatih ketelitian dalam mendiagnosis gangguan teknis serta komunikasi langsung saat membantu kebutuhan pengguna di lingkungan kerja.",
    highlights: [
      "Menangani perbaikan perangkat keras, perangkat lunak, dan gangguan jaringan harian.",
      "Merawat jaringan lokal kantor serta memasang sistem operasi dan aplikasi kerja.",
    ],
    tools: [
      "Troubleshooting Hardware",
      "Jaringan LAN",
      "Instalasi OS",
      "IT Support",
    ],
    roadmap: [
      {
        phase: "Januari 2023",
        title: "Setup Perangkat & Instalasi Sistem Operasi",
        description:
          "Melakukan pemasangan sistem operasi, konfigurasi awal, dan instalasi aplikasi kerja standar pada komputer operasional.",
        status: "Selesai",
      },
      {
        phase: "Februari 2023",
        title: "Perbaikan Hardware & Software Harian",
        description:
          "Mendiagnosis dan menangani kendala perangkat keras maupun perangkat lunak yang muncul dalam aktivitas kerja sehari-hari.",
        status: "Selesai",
      },
      {
        phase: "Maret 2023",
        title: "Pemeliharaan Jaringan Lokal Kantor",
        description:
          "Membantu pengecekan konektivitas dan perawatan rutin jaringan lokal kantor agar koneksi antar perangkat tetap stabil.",
        status: "Selesai",
      },
    ],
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: "asisten-praktikum-paw",
    title: "Practicum Assistant - Web Application Development",
    issuer: "Jurusan Teknik Informatika - Universitas Trunojoyo Madura",
    date: "1 September - 14 Desember 2026",
    category: "Teknis Utama",
    credentialId: "B/6324/UN46.3.4/PK.01.07/2026",
    previewUrl: "/certificates/asisten-praktikum-paw.webp",
  },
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
    id: "wargalab-membership",
    title: "Membership WARGA LAB Informatics Engineering",
    issuer: "Jurusan Teknik Informatika - Universitas Trunojoyo Madura",
    date: "Juli 2025 - Desember 2026",
    category: "Organisasi & Workshop",
    credentialId: "B/6323/UN46.3.4/PK.01.07/2026",
    previewUrl: "/certificates/wargalab-membership.webp",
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
