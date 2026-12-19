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
  githubHandle: 'viennn.',
  facebookUrl: 'https://www.facebook.com/vnsannn',
  facebookHandle: 'Vien Calderon II',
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
    icon: 'code',
    items: [
      { name: 'Java', icon: 'coffee', color: '#ED8B00' },
      { name: 'Python', icon: 'terminal', color: '#3776AB' },
      { name: 'JavaScript', icon: 'braces', color: '#F7DF1E' },
      { name: 'HTML5', icon: 'file-code', color: '#E34F26' },
      { name: 'CSS3', icon: 'palette', color: '#1572B6' },
    ],
  },
  {
    category: 'Web & Styling',
    icon: 'layout',
    items: [
      { name: 'Astro', icon: 'rocket', color: '#FF5D01' },
      { name: 'Tailwind CSS', icon: 'wind', color: '#38BDF8' },
      { name: 'MDX', icon: 'file-text', color: '#FCB32C' },
      { name: 'Responsive CSS', icon: 'smartphone', color: '#6BBF8A' },
    ],
  },
  {
    category: 'CS Foundations',
    icon: 'cpu',
    items: [
      { name: 'Java OOP', icon: 'boxes', color: '#D97757' },
      { name: 'OS Concurrency & Scheduling', icon: 'layers', color: '#8FA888' },
      { name: 'Semantic HTML & Forms', icon: 'check-square', color: '#C9956B' },
    ],
  },
  {
    category: 'Tools',
    icon: 'wrench',
    items: [
      { name: 'Git', icon: 'git-branch', color: '#F05032' },
      { name: 'GitHub', icon: 'github', color: '#A8A59E' },
      { name: 'VS Code', icon: 'laptop-code', color: '#23A9F2' },
    ],
  },
];
