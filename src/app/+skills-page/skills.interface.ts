export type SkillCategory = 'ai' | 'architecture' | 'consulting' | 'engineering' | 'cloud';

export interface SkillsInterface {
  category: SkillCategory;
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

// Public description only: the skill files themselves are not published.
export interface ClaudeSkill {
  name: string;
  summary: string;
  usage: string;
  article?: { title: string; url: string };
}

export interface Certification {
  name: string;
  // Shown as written: a year, or a month and year.
  date: string;
  note?: string;
  // Public credential page; the name becomes a link when present.
  url?: string;
}

export interface CertificationGroup {
  issuer: string;
  items: Certification[];
}
