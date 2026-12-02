export type TranslationKey = string;

export interface Link {
  id: string;
  url: string;
  labelKey: TranslationKey;
  ariaLabelKey: TranslationKey;
  external: boolean;
}

export interface Profile {
  name: string;
  locationKey: TranslationKey;
  roleKeys: TranslationKey[];
  introKey: TranslationKey;
  links: Link[];
  email: string | null;
  cvAvailable: boolean;
  portraitUrl: string | null;
  /** Optional. Supply a translation key in content.ts only when the wording is confirmed. */
  availabilityKey: TranslationKey | null;
}

export interface ExperienceDates {
  startKey: TranslationKey;
  endKey?: TranslationKey;
}

export interface Experience {
  id: string;
  kind: 'job' | 'volunteer';
  organisation: string;
  roleKey: TranslationKey;
  dates?: ExperienceDates;
  /** Only list tools and technologies that are explicitly confirmed for this role. */
  technologies?: string[];
  responsibilities: TranslationKey[];
  achievements?: TranslationKey[];
}

export interface Education {
  id: string;
  degreeKey: TranslationKey;
  institution: string;
  graduationKey?: TranslationKey;
}

export interface Certificate {
  id: string;
  nameKey: TranslationKey;
  issuer: string;
  url?: string;
}

export interface Skill {
  id: string;
  name: string;
  status: 'current' | 'learning';
}

export interface SkillCategory {
  id: string;
  titleKey: TranslationKey;
  skills: Skill[];
}

export type ProjectStatus = 'under-development' | 'completed' | 'planned';

export interface Project {
  id: string;
  nameKey: TranslationKey;
  status: ProjectStatus;
  statusKey: TranslationKey;
  technologies: string[];
  roleKey: TranslationKey | null;
  organisation?: string | null;
  year?: number;
  summaryKey: TranslationKey;
  problemKey: TranslationKey;
  solutionKey: TranslationKey;
  links?: Link[];
  screenshot?: string | null;
}
