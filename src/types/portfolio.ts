export type ProjectCategory = "Website" | "Mobile" | "Machine Learning";

export type ExperienceType = "Kerja" | "Mengajar" | "Organisasi" | (string & {});

export type ExperienceRoadmapStatus = "Selesai" | "Berjalan" | "Rencana";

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
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export interface ProjectPreviewSet {
  desktop: string;
  desktopWidth: number;
  desktopHeight: number;
  alt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  monogram: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  note?: string;
  previews?: ProjectPreviewSet;
}

export interface ExperiencePhoto {
  src: string;
  caption: string;
  focus?: "top" | "center";
}

export interface ExperienceRoadmapStep {
  phase: string;
  title: string;
  description: string;
  status?: ExperienceRoadmapStatus;
}

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  role: string;
  organization: string;
  period: string;
  summary?: string;
  highlights: string[];
  roadmap?: ExperienceRoadmapStep[];
  tools?: string[];
  photos?: ExperiencePhoto[];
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
