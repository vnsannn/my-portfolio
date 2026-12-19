export interface SiteProfile {
  fullName: string;
  shortName: string;
  handle: string;
  roleTitle: string;
  goalStatement: string;
  location: string;
  timezone: string;
  statusBadge: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  facebookUrl?: string;
  facebookHandle?: string;
  linkedinUrl?: string;
  linkedinHandle?: string;
  resumeUrl?: string;
  avatarUrl?: string;
  avatarAlt?: string;
  focus: string;
  coreStackSummary: string;
}

export interface JourneyItem {
  period: string;
  role: string;
  org: string;
  kind: 'Education' | 'Learning';
  description: string;
}

export interface SkillItem {
  name: string;
  icon: string;
  color: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  items: SkillItem[];
}
