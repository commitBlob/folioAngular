export type SkillCategory = 'ai' | 'engineering' | 'cloud' | 'earlier';

export interface SkillsInterface {
  activeUsage: boolean;
  category: SkillCategory;
  experience: string;
  'font-awesome': boolean;
  icon: string;
  name: string;
}

export interface SkillGroup {
  category: SkillCategory;
  title: string;
  skills: SkillsInterface[];
}

export interface AiCapability {
  name: string;
  summary: string;
  tools: string[];
  // Proof of the capability: a page on this site (route) or an external link (url).
  evidence: { label: string; route?: string; url?: string };
}

export interface Certification {
  name: string;
  year?: string;
  note?: string;
  // Public credential page; the name becomes a link when present.
  url?: string;
}

export interface CertificationGroup {
  issuer: string;
  items: Certification[];
}
