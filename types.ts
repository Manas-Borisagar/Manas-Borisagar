export type ProjectCategory = 'All' | 'Full Stack & DB' | 'React & UI' | 'Mobile & 3D';

export type AppPlatform = 'web' | 'mobile';

export interface Project {
  id: number;
  title: string;
  tagline?: string;
  category: Exclude<ProjectCategory, 'All'>;
  platform?: AppPlatform;
  description: string;
  tech: string[];
  highlights?: string[];
  image?: string;
  liveLink: string;
  sourceLink?: string;
}

export interface ProductionProject {
  id: string;
  title: string;
  tagline: string;
  institution: string;
  location: string;
  platform?: AppPlatform;
  description: string;
  highlights: string[];
  tech: string[];
  domain: string;
  liveUrl: string;
  image?: string;
  stats: { label: string; value: string }[];
}

export interface SkillItem {
  name: string;
  iconClass: string; // FontAwesome class
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface NavItem {
  name: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconClass: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location?: string;
  description: string;
  skills?: string[];
}