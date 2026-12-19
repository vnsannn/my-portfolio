export interface IconSpec {
  mode: 'brand' | 'stroke';
  viewBox: string;
  content: string;
  color?: string;
}

export const ICON_SPECS: Record<string, IconSpec> = {
  // Group headers & CS Foundations (clean monochrome/tinted stroke icons)
  code: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
  },
  layout: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path>',
  },
  cpu: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<rect width="16" height="16" x="4" y="4" rx="2"></rect><rect width="6" height="6" x="9" y="9" rx="1"></rect><path d="M15 2v2"></path><path d="M15 20v2"></path><path d="M2 15h2"></path><path d="M2 9h2"></path><path d="M20 15h2"></path><path d="M20 9h2"></path><path d="M9 2v2"></path><path d="M9 20v2"></path>',
  },
  boxes: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path>',
  },
  layers: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
  },
  'check-square': {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>',
  },
  wrench: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    content:
      '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>',
  },

  // Languages (authentic multi-color brand SVGs)
  coffee: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#ED8B00" d="M12.9 1.6c1.1 1.7-1.4 2.9-2.2 4.3-.6 1-.3 2.1.5 2.9-1.5-.9-2.3-2.3-1.4-3.8.8-1.3 2.5-2.1 3.1-3.4zM15.6 4.1c.7 1.1-.8 2-1.3 2.9-.4.7-.1 1.4.4 2-1-.6-1.6-1.5-.9-2.6.5-.8 1.5-1.3 1.8-2.3z"></path>' +
      '<path fill="#5382A1" d="M5.2 11.2h10.4v3.4a4.6 4.6 0 0 1-4.6 4.6h-1.2a4.6 4.6 0 0 1-4.6-4.6v-3.4z"></path>' +
      '<path fill="none" stroke="#5382A1" stroke-width="1.8" stroke-linecap="round" d="M15.6 12.1h1.5a2 2 0 0 1 0 4h-1.8"></path>' +
      '<path fill="#5382A1" d="M3.2 20.1c2.4.9 12.4.9 14.8 0 .4-.1.5.5.1.8-2.8 1.6-12.2 1.6-15 0-.4-.3-.3-.9.1-.8z"></path>',
  },
  terminal: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#3776AB" d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S3 6.2 3 10.7s2.6 4.3 2.6 4.3h1.6v-2.1s-.1-2.6 2.5-2.6h4.3s2.4 0 2.4-2.3V4.4S16.8 2 11.9 2zM9.6 3.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"></path>' +
      '<path fill="#FFD43B" d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s3 .3 3-4.2-2.6-4.3-2.6-4.3h-1.6v2.1s.1 2.6-2.5 2.6H10s-2.4 0-2.4 2.3v3.6S7.2 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"></path>',
  },
  braces: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E"></rect>' +
      '<path fill="#1A1918" d="M10.8 18.1c0 1.3-.8 2-2.1 2-.9 0-1.5-.4-1.9-1l1.1-.7c.2.4.4.7 1 .7.5 0 .8-.2.8-1V12h1.4v6.1h-.3zm4.8 2c-1.5 0-2.5-.7-3-1.7l1.2-.7c.3.5.7.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.6-.4-.8-1.3-1.2l-.4-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.4 1.4l-1.2.8c-.3-.5-.6-.7-1.1-.7s-.8.3-.8.7c0 .5.3.7 1.1 1l.4.2c1.5.6 2.3 1.3 2.3 2.7 0 1.6-1.2 2.5-2.7 2.5z"></path>',
  },
  'file-code': {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z"></path>' +
      '<path fill="#EF652A" d="M12 3.5v17l6-1.5L19.4 3.5H12z"></path>' +
      '<path fill="#EBEBEB" d="M12 10.6H8.5l-.2-2.3H12V6H5.8l.6 6.8H12v-2.2zm0 5.9l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3z"></path>' +
      '<path fill="#FFFFFF" d="M12 10.6v2.2h2.9l-.3 3-2.6.7v2.3l4.6-1.3.6-6.9H12zm0-4.6v2.3h5.6l.2-2.3H12z"></path>',
  },
  palette: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z"></path>' +
      '<path fill="#33A9DC" d="M12 3.5v17l6-1.5L19.4 3.5H12z"></path>' +
      '<path fill="#EBEBEB" d="M12 10.5H7.2l.2 2.2H12v-2.2zm0-4.5H6.8l.2 2.2H12V6zm0 10.5l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3z"></path>' +
      '<path fill="#FFFFFF" d="M12 10.5v2.2h2.9l-.3 3.1-2.6.7v2.3l4.6-1.3.6-7H12zm0-4.5v2.2h5.5l-.2 2.3h-2.1l.1-.8H12V6h5.7l.2-2.2H12z" opacity="0"></path>' +
      '<path fill="#FFFFFF" d="M12 6v2.2h3.5l-.2 2.3H12v2.2h3l-.3 3.1-2.7.7v2.3l4.6-1.3.7-7.7.4-3.8H12z"></path>',
  },

  // Web & Styling
  rocket: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="currentColor" d="M8.5 16.4l1.1-3.1h4.8l1.1 3.1h2.9L13.5 3.1h-3L5.6 16.4h2.9zm2.1-5.8L12 6.5l1.4 4.1h-2.8z"></path>' +
      '<path fill="#FF5D01" d="M12 16.6c-1.8 0-3 .9-3 2.1 0 1.4 1.1 2.4 2.4 3.1-.3-.8-.1-1.6.6-2 .7.4.9 1.2.6 2 1.3-.7 2.4-1.7 2.4-3.1 0-1.2-1.2-2.1-3-2.1z"></path>',
  },
  wind: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#38BDF8" d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"></path>',
  },
  'file-text': {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<rect x="1.5" y="5" width="21" height="14" rx="2.5" fill="#FCB32C"></rect>' +
      '<path fill="#1B1F24" d="M3.7 15.2V8.8h1.5l1.4 2.3 1.4-2.3h1.5v6.4H8.1v-3.9l-1.5 2.4-1.5-2.4v3.9H3.7zm8.9 0l-2-2.2h1.3V8.8h1.4V13h1.3l-2 2.2zm3.2 0l1.9-3.2-1.8-3.2h1.6l1 1.9 1-1.9h1.6l-1.8 3.2 1.9 3.2h-1.6l-1.1-2-1.1 2h-1.6z"></path>',
  },
  smartphone: {
    mode: 'stroke',
    viewBox: '0 0 24 24',
    color: '#6BBF8A',
    content:
      '<rect x="2" y="4" width="14" height="11" rx="1.8"></rect><line x1="6" y1="18" x2="12" y2="18"></line><line x1="9" y1="15" x2="9" y2="18"></line><rect x="15" y="9" width="7" height="11" rx="1.5" fill="var(--surface-elevated)"></rect><line x1="18.5" y1="17.5" x2="18.5" y2="17.51"></line>',
  },

  // Tools
  'git-branch': {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#F05032" d="M21.6 11.2L12.8 2.4a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2.1-2.1v5.5a1.4 1.4 0 1 1-1.2-.1V9.1a1.4 1.4 0 0 1-.8-1.9L8.3 5l-5.9 5.9a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.5z"></path>',
  },
  github: {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z"></path>',
  },
  'laptop-code': {
    mode: 'brand',
    viewBox: '0 0 24 24',
    content:
      '<path fill="#0065A9" d="M17.6 2.2l-10.3 9.4L3.6 8.8 2 9.7v4.6l1.6.9 3.7-2.8 10.3 9.4L22 19.7V4.3l-4.4-2.1z"></path>' +
      '<path fill="#007ACC" d="M17.6 2.2l-8.4 7.7 8.4 6.4V2.2z" opacity="0.25"></path>' +
      '<path fill="#1F9CF0" d="M17.6 2.2L22 4.3v15.4l-4.4 2.1V2.2z"></path>' +
      '<path fill="#FFFFFF" d="M17.6 7.4L11.3 12l6.3 4.6V7.4z" opacity="0.22"></path>',
  },
};

// Only Languages, Web & Styling, and Tools receive icons on project/blog pills.
// Concept tags (OOP, CLI, multiprocessing, accessibility, forms, os, concurrency, etc.) return null.
const TECH_ICON_KEYS: Record<string, string> = {
  java: 'coffee',
  python: 'terminal',
  javascript: 'braces',
  js: 'braces',
  html: 'file-code',
  html5: 'file-code',
  css: 'palette',
  css3: 'palette',
  astro: 'rocket',
  tailwind: 'wind',
  'tailwind css': 'wind',
  mdx: 'file-text',
  'responsive css': 'smartphone',
  git: 'git-branch',
  github: 'github',
  'vs code': 'laptop-code',
  vscode: 'laptop-code',
};

export function getTechIcon(label: string): IconSpec | null {
  const key = label.trim().toLowerCase();
  const iconKey = TECH_ICON_KEYS[key];
  return iconKey ? (ICON_SPECS[iconKey] ?? null) : null;
}
