import type { JourneyItem, SiteProfile, SkillGroup } from '../types/site';

export const siteProfile: SiteProfile = {
  fullName: 'Vien Fritzgerald Calderon',
  shortName: 'Vien Calderon',
  handle: 'vnsannn',
  roleTitle: '2nd Year BSIT Student',
  goalStatement: 'Aiming to become a full-stack web developer.',
  location: 'Bulacan, Philippines',
  timezone: 'UTC+8',
  statusBadge: 'Still learning',
  email: 'viencalderon15@gmail.com',
  githubUrl: 'https://github.com/vnsannn',
  githubHandle: '@vnsannn',
  facebookUrl: 'https://www.facebook.com/vnsannn',
  facebookHandle: '@vnsannn',
  // Leave optional links undefined until ready so no dead links render.
  linkedinUrl: undefined,
  linkedinHandle: undefined,
  resumeUrl: undefined,
  avatarUrl: '/images/vien-portrait.jpg',
  avatarAlt: 'Portrait of Vien Fritzgerald Calderon',
  focus: 'Full-Stack Web & CS Fundamentals',
  coreStackSummary: 'Java, Python, JavaScript, Git',
};

export const journeyItems: JourneyItem[] = [
  {
    period: 'Jun 30, 2025 - Present',
    role: 'B.S. in Information Technology (2nd Year)',
    org: 'Dalubhasaang Politekniko ng Lungsod ng Baliwag',
    kind: 'Education',
    description:
      'Building foundations in object-oriented programming (Java), operating systems concurrency and scheduling (Python), and structured problem solving through lab coursework.',
  },
  {
    period: '2025 - Present',
    role: 'Self-Directed Full-Stack Web Roadmap',
    org: 'Personal Study & GitHub Projects',
    kind: 'Learning',
    description:
      'Practicing semantic HTML, responsive CSS layout behaviors, custom JavaScript form validation, and Git/GitHub workflows while building this portfolio with Astro and TypeScript.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Web & Styling',
    items: ['Astro', 'Tailwind CSS', 'MDX', 'Responsive CSS'],
  },
  {
    category: 'CS Foundations',
    items: ['Java OOP', 'OS Concurrency & Scheduling', 'Semantic HTML & Forms'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];
