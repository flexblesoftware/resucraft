import { formatDisplayUrl, normalizeExternalUrl } from './validation.js';

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function cleanBullets(bullets) {
  if (!Array.isArray(bullets)) return [];
  return bullets.map(clean).filter(Boolean);
}

export function getVisibleResumeContent(data) {
  const rawPersonal = data?.personal || {};
  const personal = {
    fullName: clean(rawPersonal.fullName),
    title: clean(rawPersonal.title),
    email: clean(rawPersonal.email),
    phone: clean(rawPersonal.phone),
    location: clean(rawPersonal.location),
    website: clean(rawPersonal.website),
    linkedin: clean(rawPersonal.linkedin),
    github: clean(rawPersonal.github),
  };

  const contactItems = [];
  if (personal.email) {
    contactItems.push({
      key: 'email',
      label: personal.email,
      href: `mailto:${personal.email}`,
    });
  }
  if (personal.phone) {
    contactItems.push({
      key: 'phone',
      label: personal.phone,
      href: null,
    });
  }
  if (personal.location) {
    contactItems.push({
      key: 'location',
      label: personal.location,
      href: null,
    });
  }
  if (personal.website) {
    contactItems.push({
      key: 'website',
      label: formatDisplayUrl(personal.website),
      href: normalizeExternalUrl(personal.website),
    });
  }
  if (personal.linkedin) {
    contactItems.push({
      key: 'linkedin',
      label: formatDisplayUrl(personal.linkedin),
      href: normalizeExternalUrl(personal.linkedin),
    });
  }
  if (personal.github) {
    contactItems.push({
      key: 'github',
      label: formatDisplayUrl(personal.github),
      href: normalizeExternalUrl(personal.github),
    });
  }

  const summary = clean(data?.summary);

  const experience = (data?.experience || [])
    .map((item) => {
      const bullets = cleanBullets(item.bullets);
      const role = clean(item.role);
      const company = clean(item.company);
      const location = clean(item.location);
      const startDate = clean(item.startDate);
      const endDate = item.isCurrent ? 'Present' : clean(item.endDate);
      const hasAny =
        role || company || location || startDate || endDate || bullets.length > 0;
      if (!hasAny) return null;
      return {
        id: item.id,
        role,
        company,
        location,
        dateRange: [startDate, endDate].filter(Boolean).join(' - '),
        bullets,
      };
    })
    .filter(Boolean);

  const education = (data?.education || [])
    .map((item) => {
      const institution = clean(item.institution);
      const degree = clean(item.degree);
      const field = clean(item.field);
      const graduationYear = clean(item.graduationYear);
      const gpa = clean(item.gpa);
      const hasAny = institution || degree || field || graduationYear || gpa;
      if (!hasAny) return null;
      return {
        id: item.id,
        institution,
        degreeLine: [degree, field].filter(Boolean).join(' in '),
        graduationYear,
        gpa,
      };
    })
    .filter(Boolean);

  const projects = (data?.projects || [])
    .map((item) => {
      const name = clean(item.name);
      const techStack = clean(item.techStack);
      const link = clean(item.link);
      const bullets = cleanBullets(item.bullets);
      const hasAny = name || techStack || link || bullets.length > 0;
      if (!hasAny) return null;
      return {
        id: item.id,
        name,
        techStack,
        linkDisplay: formatDisplayUrl(link),
        linkHref: link ? normalizeExternalUrl(link) : '',
        bullets,
      };
    })
    .filter(Boolean);

  const skills = (data?.skills || [])
    .map((group) => {
      const category = clean(group.category);
      const items = Array.isArray(group.items)
        ? group.items.map(clean).filter(Boolean)
        : [];
      if (!category && items.length === 0) return null;
      return {
        id: group.id,
        category,
        items,
      };
    })
    .filter(Boolean);

  const certifications = (data?.certifications || [])
    .map((item) => {
      const title = clean(item.title);
      const issuer = clean(item.issuer);
      const year = clean(item.year);
      const link = clean(item.link);
      if (!title && !issuer && !year && !link) return null;
      return {
        id: item.id,
        title,
        issuer,
        year,
        linkDisplay: formatDisplayUrl(link),
        linkHref: link ? normalizeExternalUrl(link) : '',
      };
    })
    .filter(Boolean);

  const hasVisibleContent = Boolean(
    personal.fullName ||
      personal.title ||
      contactItems.length > 0 ||
      summary ||
      experience.length > 0 ||
      education.length > 0 ||
      projects.length > 0 ||
      skills.length > 0 ||
      certifications.length > 0
  );

  return {
    personal,
    contactItems,
    summary,
    experience,
    education,
    projects,
    skills,
    certifications,
    sectionOrder: data?.sectionOrder || [],
    hasVisibleContent,
  };
}
