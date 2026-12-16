export const TEMPLATES = [
  {
    id: 'classic',
    name: 'Classic Executive',
    subtitle: 'Corporate, Finance & Management',
    description:
      'Traditional single-column layout with crisp typographic hierarchy, centered header, and ruled section dividers built for high ATS readability.',
  },
  {
    id: 'modern',
    name: 'Modern Minimal',
    subtitle: 'Product, Design & General Tech',
    description:
      'Balanced sans-serif spacing with subtle accent markers, clean left-aligned metadata, and scannable achievement lists.',
  },
  {
    id: 'tech',
    name: 'Tech Developer',
    subtitle: 'Software Engineering & Students',
    description:
      'Structured for technical roles—foregrounds Technical Skills, Projects with repository links, and Work Experience clearly.',
  },
];

export const ACCENT_COLORS = [
  { id: 'slate', name: 'Slate Black', hex: '#0F172A' },
  { id: 'navy', name: 'Navy Blue', hex: '#1E3A8A' },
  { id: 'emerald', name: 'Emerald', hex: '#047857' },
  { id: 'burgundy', name: 'Burgundy', hex: '#881337' },
  { id: 'charcoal', name: 'Charcoal', hex: '#374151' },
];

export const FONT_OPTIONS = [
  {
    id: 'inter',
    name: 'Inter / Helvetica',
    cssFamily: "'Inter', system-ui, -apple-system, sans-serif",
    pdfFamily: 'Helvetica',
  },
  {
    id: 'georgia',
    name: 'Georgia / Times',
    cssFamily: "Georgia, Cambria, 'Times New Roman', Times, serif",
    pdfFamily: 'Times-Roman',
  },
  {
    id: 'roboto',
    name: 'Roboto / Clean Sans',
    cssFamily: "'Roboto', system-ui, -apple-system, sans-serif",
    pdfFamily: 'Helvetica',
  },
];

export const DEFAULT_SECTION_ORDER = [
  'summary',
  'experience',
  'projects',
  'education',
  'skills',
  'certifications',
];

export const SECTION_LABELS = {
  personal: 'Personal Info',
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  projects: 'Projects',
  skills: 'Skills',
  certifications: 'Certifications',
  order: 'Section Order',
};

export const RESUME_SECTION_TITLES = {
  summary: 'Professional Summary',
  experience: 'Work Experience',
  education: 'Education',
  projects: 'Projects',
  skills: 'Skills',
  certifications: 'Certifications & Achievements',
};

export const LOCAL_STORAGE_KEY = 'resucraft_resume_data_v1';
export const THEME_STORAGE_KEY = 'resucraft_theme_v1';

export function createEmptyResumeData() {
  return {
    personal: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: '',
    },
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: [],
    certifications: [],
    sectionOrder: [...DEFAULT_SECTION_ORDER],
  };
}

export function createDefaultSettings() {
  return {
    template: 'classic',
    accentColor: '#0F172A',
    font: 'inter',
  };
}
