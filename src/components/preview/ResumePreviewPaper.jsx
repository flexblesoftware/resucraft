import { FileText } from 'lucide-react';
import { FONT_OPTIONS, RESUME_SECTION_TITLES } from '../../constants/options';
import { getVisibleResumeContent } from '../../utils/resumeFilter';

function SectionHeader({ title, template, accentColor }) {
  if (template === 'classic') {
    return (
      <h2
        className="mb-2 border-b pb-1 text-[12px] font-bold uppercase tracking-[0.12em]"
        style={{ color: accentColor, borderColor: accentColor }}
      >
        {title}
      </h2>
    );
  }

  if (template === 'modern') {
    return (
      <div className="mb-2.5 flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <h2
          className="text-[12px] font-bold uppercase tracking-[0.1em]"
          style={{ color: accentColor }}
        >
          {title}
        </h2>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
    );
  }

  // Tech Developer
  return (
    <div
      className="mb-2 border-l-[3px] bg-slate-100/90 px-2.5 py-1"
      style={{ borderColor: accentColor }}
    >
      <h2
        className="text-[11.5px] font-bold uppercase tracking-[0.09em]"
        style={{ color: accentColor }}
      >
        {title}
      </h2>
    </div>
  );
}

export default function ResumePreviewPaper({ data, settings }) {
  const visible = getVisibleResumeContent(data);
  const template = settings?.template || 'classic';
  const accentColor = settings?.accentColor || '#0F172A';
  const fontOption =
    FONT_OPTIONS.find((f) => f.id === settings?.font) || FONT_OPTIONS[0];

  if (!visible.hasVisibleContent) {
    return (
      <div
        className="a4-paper flex flex-col items-center justify-center p-14 text-center shadow-paper"
        style={{ fontFamily: fontOption.cssFamily }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-400">
          <FileText className="h-7 w-7" />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-slate-800">
          Your A4 Resume Preview Is Ready
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
          Start filling in your Personal Information, Experience, Education, Projects, or
          Skills on the left panel. Only sections with your content will appear here.
        </p>
      </div>
    );
  }

  const renderHeader = () => {
    const { personal, contactItems } = visible;
    if (!personal.fullName && !personal.title && contactItems.length === 0) {
      return null;
    }

    if (template === 'classic') {
      return (
        <header
          className="mb-5 border-b-2 pb-3.5 text-center"
          style={{ borderColor: accentColor }}
        >
          {personal.fullName && (
            <h1
              className="text-[24px] font-bold tracking-tight"
              style={{ color: accentColor }}
            >
              {personal.fullName}
            </h1>
          )}
          {personal.title && (
            <p className="mt-0.5 text-[13px] font-medium text-slate-700">
              {personal.title}
            </p>
          )}
          {contactItems.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11px] text-slate-600">
              {contactItems.map((item, idx) => (
                <span key={item.key} className="inline-flex items-center gap-2.5">
                  {idx > 0 && <span className="text-slate-300">|</span>}
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </span>
              ))}
            </div>
          )}
        </header>
      );
    }

    if (template === 'modern') {
      return (
        <header
          className="mb-5 border-l-4 pl-4"
          style={{ borderColor: accentColor }}
        >
          {personal.fullName && (
            <h1 className="text-[25px] font-bold tracking-tight text-slate-900">
              {personal.fullName}
            </h1>
          )}
          {personal.title && (
            <p
              className="mt-0.5 text-[13px] font-semibold"
              style={{ color: accentColor }}
            >
              {personal.title}
            </p>
          )}
          {contactItems.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
              {contactItems.map((item, idx) => (
                <span key={item.key} className="inline-flex items-center gap-3">
                  {idx > 0 && <span className="text-slate-300">/</span>}
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span>{item.label}</span>
                  )}
                </span>
              ))}
            </div>
          )}
        </header>
      );
    }

    // Tech Developer
    return (
      <header className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-slate-300 pb-3.5">
        <div>
          {personal.fullName && (
            <h1 className="text-[24px] font-bold tracking-tight text-slate-900">
              {personal.fullName}
            </h1>
          )}
          {personal.title && (
            <p
              className="mt-0.5 text-[13px] font-semibold"
              style={{ color: accentColor }}
            >
              {personal.title}
            </p>
          )}
        </div>
        {contactItems.length > 0 && (
          <div className="flex flex-col items-end gap-0.5 text-right text-[10.5px] text-slate-600">
            {contactItems.map((item) =>
              item.href ? (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  {item.label}
                </a>
              ) : (
                <span key={item.key}>{item.label}</span>
              )
            )}
          </div>
        )}
      </header>
    );
  };

  const renderSection = (sectionKey) => {
    switch (sectionKey) {
      case 'summary':
        if (!visible.summary) return null;
        return (
          <section key="summary" className="mb-4">
            <SectionHeader
              title={RESUME_SECTION_TITLES.summary}
              template={template}
              accentColor={accentColor}
            />
            <p className="whitespace-pre-line text-[11.5px] leading-[1.55] text-slate-700">
              {visible.summary}
            </p>
          </section>
        );

      case 'experience':
        if (visible.experience.length === 0) return null;
        return (
          <section key="experience" className="mb-4">
            <SectionHeader
              title={RESUME_SECTION_TITLES.experience}
              template={template}
              accentColor={accentColor}
            />
            <div className="space-y-3">
              {visible.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-[12px] font-bold text-slate-900">
                      {exp.role || exp.company}
                      {exp.role && exp.company && (
                        <span className="font-semibold text-slate-700">
                          {' '}
                          — {exp.company}
                        </span>
                      )}
                    </div>
                    {exp.dateRange && (
                      <span className="shrink-0 text-[10.5px] font-medium text-slate-600">
                        {exp.dateRange}
                      </span>
                    )}
                  </div>
                  {exp.location && (
                    <div className="text-[10.5px] italic text-slate-500">
                      {exp.location}
                    </div>
                  )}
                  {exp.bullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-[1.48] text-slate-700">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'education':
        if (visible.education.length === 0) return null;
        return (
          <section key="education" className="mb-4">
            <SectionHeader
              title={RESUME_SECTION_TITLES.education}
              template={template}
              accentColor={accentColor}
            />
            <div className="space-y-2">
              {visible.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-baseline justify-between gap-3"
                >
                  <div>
                    <div className="text-[12px] font-bold text-slate-900">
                      {edu.institution}
                    </div>
                    {(edu.degreeLine || edu.gpa) && (
                      <div className="text-[11px] text-slate-700">
                        {edu.degreeLine}
                        {edu.degreeLine && edu.gpa ? ' | ' : ''}
                        {edu.gpa ? `GPA / Score: ${edu.gpa}` : ''}
                      </div>
                    )}
                  </div>
                  {edu.graduationYear && (
                    <span className="shrink-0 text-[10.5px] font-medium text-slate-600">
                      {edu.graduationYear}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'projects':
        if (visible.projects.length === 0) return null;
        return (
          <section key="projects" className="mb-4">
            <SectionHeader
              title={RESUME_SECTION_TITLES.projects}
              template={template}
              accentColor={accentColor}
            />
            <div className="space-y-2.5">
              {visible.projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-[12px] font-bold text-slate-900">
                      {proj.name}
                      {proj.techStack && (
                        <span className="font-normal text-slate-600">
                          {' '}
                          ({proj.techStack})
                        </span>
                      )}
                    </div>
                    {proj.linkHref && (
                      <a
                        href={proj.linkHref}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 text-[10.5px] font-medium underline decoration-slate-300 underline-offset-2"
                        style={{ color: accentColor }}
                      >
                        {proj.linkDisplay}
                      </a>
                    )}
                  </div>
                  {proj.bullets.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-[1.48] text-slate-700">
                      {proj.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      case 'skills':
        if (visible.skills.length === 0) return null;
        return (
          <section key="skills" className="mb-4">
            <SectionHeader
              title={
                template === 'tech'
                  ? 'Technical Skills'
                  : RESUME_SECTION_TITLES.skills
              }
              template={template}
              accentColor={accentColor}
            />
            <div className="space-y-1">
              {visible.skills.map((group) => (
                <div key={group.id} className="text-[11px] leading-[1.5] text-slate-700">
                  {group.category && (
                    <span className="font-bold text-slate-900">
                      {group.category}:{' '}
                    </span>
                  )}
                  <span>{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case 'certifications':
        if (visible.certifications.length === 0) return null;
        return (
          <section key="certifications" className="mb-4">
            <SectionHeader
              title={RESUME_SECTION_TITLES.certifications}
              template={template}
              accentColor={accentColor}
            />
            <div className="space-y-1.5">
              {visible.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-baseline justify-between gap-3 text-[11px]"
                >
                  <div>
                    <span className="font-bold text-slate-900">{cert.title}</span>
                    {cert.issuer && (
                      <span className="text-slate-700"> — {cert.issuer}</span>
                    )}
                    {cert.linkHref && (
                      <a
                        href={cert.linkHref}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-2 text-[10.5px] underline decoration-slate-300 underline-offset-2"
                        style={{ color: accentColor }}
                      >
                        {cert.linkDisplay}
                      </a>
                    )}
                  </div>
                  {cert.year && (
                    <span className="shrink-0 text-[10.5px] font-medium text-slate-600">
                      {cert.year}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <article
      className="a4-paper px-11 py-10 text-slate-900 shadow-paper"
      style={{ fontFamily: fontOption.cssFamily }}
    >
      {renderHeader()}
      {visible.sectionOrder.map(renderSection)}
    </article>
  );
}
