export type ProjectCategory = 'ai' | 'fullstack' | 'frontend' | 'data';

export interface Project {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  category: ProjectCategory;
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  /** A real screenshot of the live product, served from public/screens. */
  image?: string;
  imageAlt?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  /** Study entries stay in the experience list but are not part of the career timeline. */
  kind?: 'work' | 'study';
  highlights: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  issued: string;
}

export type SocialPlatform = 'github' | 'linkedin' | 'x' | 'email';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  location: string;
  email: string;
  resumeUrl: string;
  about: string[];
  stats: Stat[];
  socials: SocialLink[];
  skillGroups: SkillGroup[];
  orbitSkills: string[];
  experience: ExperienceItem[];
  certifications: Certification[];
  projects: Project[];
}
