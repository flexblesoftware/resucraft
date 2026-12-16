import {
  ACCENT_COLORS,
  DEFAULT_SECTION_ORDER,
  FONT_OPTIONS,
  TEMPLATES,
  createDefaultSettings,
  createEmptyResumeData,
} from '../constants/options.js';

export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function sanitizeFilename(name) {
  const cleaned = String(name || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned ? `${cleaned}_Resume.pdf` : 'Resume.pdf';
}

export function formatDisplayUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  return trimmed.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');
}

export function normalizeExternalUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function asString(value) {
  return typeof value === 'string' ? value : '';
}

function asStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string');
}

function validateSectionOrder(order) {
  if (!Array.isArray(order)) return [...DEFAULT_SECTION_ORDER];
  const valid = order.filter((item) => DEFAULT_SECTION_ORDER.includes(item));
  const missing = DEFAULT_SECTION_ORDER.filter((item) => !valid.includes(item));
  return [...new Set([...valid, ...missing])];
}

export function validateAndNormalizeImport(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Invalid JSON structure: expected a resume backup object.');
  }

  const rawData = payload.data && typeof payload.data === 'object' ? payload.data : payload;
  if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData)) {
    throw new Error('Invalid JSON structure: missing resume data object.');
  }

  const hasRecognizedKey = [
    'personal',
    'summary',
    'experience',
    'education',
    'projects',
    'skills',
    'certifications',
  ].some((key) => key in rawData);

  if (!hasRecognizedKey) {
    throw new Error('Unrecognized file format: no valid resume sections found.');
  }

  const base = createEmptyResumeData();
  const rawPersonal =
    rawData.personal && typeof rawData.personal === 'object' ? rawData.personal : {};

  const normalizedData = {
    personal: {
      fullName: asString(rawPersonal.fullName),
      title: asString(rawPersonal.title),
      email: asString(rawPersonal.email),
      phone: asString(rawPersonal.phone),
      location: asString(rawPersonal.location),
      website: asString(rawPersonal.website),
      linkedin: asString(rawPersonal.linkedin),
      github: asString(rawPersonal.github),
    },
    summary: asString(rawData.summary),
    experience: Array.isArray(rawData.experience)
      ? rawData.experience
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            id: asString(item.id) || generateId(),
            company: asString(item.company),
            role: asString(item.role),
            location: asString(item.location),
            startDate: asString(item.startDate),
            endDate: asString(item.endDate),
            isCurrent: Boolean(item.isCurrent),
            bullets: asStringArray(item.bullets),
          }))
      : base.experience,
    education: Array.isArray(rawData.education)
      ? rawData.education
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            id: asString(item.id) || generateId(),
            institution: asString(item.institution),
            degree: asString(item.degree),
            field: asString(item.field),
            graduationYear: asString(item.graduationYear),
            gpa: asString(item.gpa),
          }))
      : base.education,
    projects: Array.isArray(rawData.projects)
      ? rawData.projects
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            id: asString(item.id) || generateId(),
            name: asString(item.name),
            techStack: asString(item.techStack),
            link: asString(item.link),
            bullets: asStringArray(item.bullets),
          }))
      : base.projects,
    skills: Array.isArray(rawData.skills)
      ? rawData.skills
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            id: asString(item.id) || generateId(),
            category: asString(item.category),
            items: asStringArray(item.items),
          }))
      : base.skills,
    certifications: Array.isArray(rawData.certifications)
      ? rawData.certifications
          .filter((item) => item && typeof item === 'object')
          .map((item) => ({
            id: asString(item.id) || generateId(),
            title: asString(item.title),
            issuer: asString(item.issuer),
            year: asString(item.year),
            link: asString(item.link),
          }))
      : base.certifications,
    sectionOrder: validateSectionOrder(rawData.sectionOrder),
  };

  const defaults = createDefaultSettings();
  const rawSettings =
    payload.settings && typeof payload.settings === 'object' ? payload.settings : {};
  const validTemplateIds = TEMPLATES.map((t) => t.id);
  const validColorHexes = ACCENT_COLORS.map((c) => c.hex);
  const validFontIds = FONT_OPTIONS.map((f) => f.id);

  const normalizedSettings = {
    template: validTemplateIds.includes(rawSettings.template)
      ? rawSettings.template
      : defaults.template,
    accentColor: validColorHexes.includes(rawSettings.accentColor)
      ? rawSettings.accentColor
      : defaults.accentColor,
    font: validFontIds.includes(rawSettings.font) ? rawSettings.font : defaults.font,
  };

  return {
    data: normalizedData,
    settings: normalizedSettings,
  };
}

export function hasAnyResumeContent(data) {
  if (!data) return false;
  const personalFilled = Object.values(data.personal || {}).some(
    (val) => typeof val === 'string' && val.trim().length > 0
  );
  if (personalFilled) return true;
  if (typeof data.summary === 'string' && data.summary.trim().length > 0) return true;
  if ((data.experience || []).length > 0) return true;
  if ((data.education || []).length > 0) return true;
  if ((data.projects || []).length > 0) return true;
  if ((data.skills || []).length > 0) return true;
  if ((data.certifications || []).length > 0) return true;
  return false;
}
