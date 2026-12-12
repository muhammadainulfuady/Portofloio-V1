export type ThemeMode = "light" | "dark";

export type ProjectCategory = "Backend" | "Fullstack" | "ML / Data";

export type ExperienceType = "Kerja" | "Mengajar" | "Organisasi";

export type CertificateCategory =
  | "Teknis Utama"
  | "Komunitas (GDGoC)"
  | "Organisasi & Workshop"
  | "Lomba & Kompetisi";

export interface ProfileInfo {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  githubUrl: string;
  photoUrl: string;
  cvUrl: string;
  aboutParagraphs: string[];
  terminalSummary: {
    domisili: string;
    fokus: string;
    status: string;
  };
}

export interface SkillItem {
  name: string;
  icon?: string;
  invertDark?: boolean;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  note?: string;
}

export interface ExperiencePhoto {
  src: string;
  caption: string;
  focus?: "top" | "center";
}

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
  photos?: ExperiencePhoto[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificateCategory;
  credentialId?: string;
  previewUrl: string;
}
