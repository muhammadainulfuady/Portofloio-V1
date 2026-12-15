import type {
  CertificateItem,
  EducationItem,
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
    "Mengembangkan sistem backend dan aplikasi web yang terstruktur, aman, dan skalabel, serta mengeksplorasi teknologi Machine Learning untuk menyelesaikan permasalahan nyata.",
  location: "Gresik, Jawa Timur",
  availability:
    "Terbuka untuk kolaborasi, proyek freelance, dan peluang kerja.",
  email: "ainulfuadi1234@gmail.com",
  whatsappNumber: "6285808406486",
  whatsappDisplay: "+62 85 808 406 486",
  githubUrl: "https://github.com/muhammadainulfuady",
  photoUrl: "/images/profile.png",
  cvUrl: "/CV_Muhammad_Ainul_Fuady_Backend_Developer.pdf",
  aboutParagraphs: [
    "Saya merupakan mahasiswa Teknik Informatika yang memiliki ketertarikan pada pengembangan perangkat lunak, khususnya Backend Development, Web Development, serta Machine Learning. Saya berfokus pada perancangan API, pengelolaan arsitektur aplikasi, dan pengembangan sistem yang terstruktur, aman, serta mudah dikembangkan.",
    "Selain mengembangkan aplikasi web, saya juga tertarik mengeksplorasi Machine Learning, mulai dari pengolahan data, analisis data, hingga pengembangan model untuk menemukan pola dan menghasilkan solusi dari permasalahan nyata.",
    "Di luar kegiatan pengembangan, saya aktif membimbing mahasiswa dalam kegiatan praktikum. Pengalaman tersebut membantu saya mengembangkan kemampuan komunikasi, pemecahan masalah, dan kolaborasi.",
  ],
  terminalSummary: {
    domisili: "Gresik, Jawa Timur",
    fokus: "Backend, Fullstack & Data",
    status: "available",
  },
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & Arsitektur",
    items: [
      { name: "PHP", icon: "/icons/tech/php.svg" },
      { name: "Laravel", icon: "/icons/tech/laravel.svg" },
      { name: "Golang", icon: "/icons/tech/golang.svg" },
      { name: "Gin", icon: "/icons/tech/gin.svg" },
      { name: "Node.js", icon: "/icons/tech/nodejs.svg" },
      { name: "RESTful API" },
      { name: "JWT & OTP Auth" },
      { name: "MVC" },
      { name: "Clean Architecture" },
    ],
  },
  {
    title: "Frontend & UI",
    items: [
      { name: "JavaScript", icon: "/icons/tech/javascript.svg" },
      { name: "TypeScript", icon: "/icons/tech/typescript.svg" },
      { name: "React.js", icon: "/icons/tech/react.svg" },
      { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.svg" },
      { name: "HTML", icon: "/icons/tech/html.svg" },
      { name: "CSS", icon: "/icons/tech/css.svg" },
    ],
  },
  {
    title: "Database & Tooling",
    items: [
      { name: "MySQL", icon: "/icons/tech/mysql.svg" },
      { name: "Git", icon: "/icons/tech/git.svg" },
      { name: "GitHub", icon: "/icons/tech/github.svg", invertDark: true },
      { name: "Postman", icon: "/icons/tech/postman.svg" },
    ],
  },
  {
    title: "AI, Data & Jaringan",
    items: [
      { name: "Python", icon: "/icons/tech/python.svg" },
      { name: "Dasar Machine Learning" },
      { name: "CRISP-DM" },
      { name: "Cisco Networking", icon: "/icons/tech/cisco.svg" },
      { name: "IT Support & TKJ" },
    ],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "technotainment-2025",
    title: "Technotainment 2025",
    category: "Fullstack",
    description:
      "Merancang dan mengembangkan website resmi acara Technotainment 2025 UKMFT-ITC menggunakan PHP dan Laravel sebagai bagian dari divisi Penelitian dan Pengembangan.",
    techStack: ["PHP", "Laravel", "MySQL"],
    note: "Repositori internal organisasi",
  },
  {
    id: "go-todolist",
    title: "Go Todolist API (Eisenhower Matrix)",
    category: "Backend",
    description:
      "RESTful API berbasis Go untuk mengelola tugas harian berdasarkan 4 kuadran skala prioritas Matriks Eisenhower. Dilengkapi autentikasi passwordless OTP email via Resend API, token JWT, dan MySQL.",
    techStack: ["Golang", "MySQL", "JWT", "Resend API", "RESTful API"],
    githubUrl: "https://github.com/muhammadainulfuady/go_todolist",
  },
  {
    id: "elektronik-modern",
    title: "Elektronik Modern (E-Commerce)",
    category: "Fullstack",
    description:
      "Platform toko online elektronik berbasis Laravel 13 dan Tailwind CSS 4 yang mendukung sistem multi-role (Admin, Owner, Customer) serta integrasi alamat real-time se-Indonesia.",
    techStack: ["PHP", "Laravel 13", "Tailwind CSS 4", "Blade", "MySQL"],
    githubUrl: "https://github.com/muhammadainulfuady/elektronik-modern",
    liveUrl: "https://elektronik-modern-production.up.railway.app",
  },
  {
    id: "toko-rejeki-moro",
    title: "Toko Rejeki Moro (E-Commerce UMKM)",
    category: "Fullstack",
    description:
      "Platform penjualan online UMKM berbasis React + Vite dan PHP Native REST API dalam kontainer Docker, mendukung integrasi QRIS/Midtrans webhook serta deploy terpisah di Vercel dan Railway.",
    techStack: ["React.js", "PHP Native API", "MySQL", "Docker", "Vercel & Railway"],
    githubUrl: "https://github.com/muhammadainulfuady/Toko-Rejeki-Moro",
    liveUrl: "https://toko-rejeki-moro.vercel.app",
  },
  {
    id: "sintaks",
    title: "Sintaks (E-Learning + NOVA AI)",
    category: "Fullstack",
    description:
      "Platform e-learning pemrograman interaktif berbahasa Indonesia dengan Learning Path terstruktur, Lesson interaktif, Quiz evaluasi otomatis, serta AI learning assistant bernama NOVA.",
    techStack: ["HTML", "CSS", "JavaScript", "AI Assistant"],
    githubUrl: "https://github.com/muhammadainulfuady/Sintaks",
  },
  {
    id: "project-image-classification",
    title: "Klasifikasi Kerapian Sandal",
    category: "ML / Data",
    description:
      "Proyek Sains Data 2026 untuk mengklasifikasikan kerapian sandal (Rapi vs Berantakan) memakai metodologi CRISP-DM dan Ensemble Learning dari 18 fitur citra terstandarisasi.",
    techStack: ["Python", "Jupyter Notebook", "CRISP-DM", "Ensemble Learning"],
    githubUrl:
      "https://github.com/muhammadainulfuady/ProjectImageClasification",
  },
  {
    id: "audio-classification",
    title: "Voice Authenticity Detector",
    category: "ML / Data",
    description:
      "Sistem klasifikasi audio untuk membedakan suara manusia asli (Human Voice) dan suara buatan AI (AI Generated Voice) dengan pendekatan CRISP-DM dan Deep Learning 1D-CNN.",
    techStack: ["Python", "Jupyter Notebook", "1D-CNN", "Deep Learning"],
    githubUrl: "https://github.com/muhammadainulfuady/AudioClasification",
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
      "Mengelola operasional laboratorium dan mengatur jadwal pelaksanaan praktikum mahasiswa.",
      "Mengajar serta membimbing mahasiswa pada mata kuliah Pengembangan Aplikasi Web dengan fokus pada PHP dan MySQL.",
    ],
  },
  {
    id: "ukmft-itc-litbang",
    type: "Organisasi",
    role: "Staff Penelitian dan Pengembangan",
    organization: "UKMFT-ITC Universitas Trunojoyo Madura",
    period: "Januari 2025 - Desember 2025",
    highlights: [
      "Mengeksekusi 4 program kerja utama di divisi Penelitian dan Pengembangan.",
      "Merancang dan mengembangkan website resmi acara Technotainment 2025 menggunakan PHP dan Laravel.",
      "Melakukan riset informasi kompetisi TI, memberikan bedah teknis kepada anggota, serta memfasilitasi operasional Study Club.",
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
      "Melakukan troubleshooting perangkat keras, perangkat lunak, dan jaringan harian.",
      "Memelihara konektivitas jaringan lokal serta instalasi dan konfigurasi sistem operasi maupun aplikasi perkantoran.",
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: "utm",
    degree: "S1 Teknik Informatika",
    institution: "Universitas Trunojoyo Madura",
    period: "2024 - Sekarang",
  },
  {
    id: "smk",
    degree: "Teknik Komputer dan Jaringan",
    institution: "SMKS Nurul Hidayah",
    period: "2021 - 2024",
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
