import { Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { RESUME_SECTION_TITLES } from '../constants/options';
import { getVisibleResumeContent } from '../utils/resumeFilter';

function resolveFont(fontId, variant = 'regular') {
  const isSerif = fontId === 'georgia';
  if (isSerif) {
    if (variant === 'bold') return 'Times-Bold';
    if (variant === 'italic') return 'Times-Italic';
    return 'Times-Roman';
  }
  if (variant === 'bold') return 'Helvetica-Bold';
  if (variant === 'italic') return 'Helvetica-Oblique';
  return 'Helvetica';
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    paddingTop: 34,
    paddingBottom: 34,
    paddingHorizontal: 38,
    fontSize: 9.5,
    lineHeight: 1.42,
  },
  // Classic Header
  classicHeader: {
    alignItems: 'center',
    borderBottomWidth: 1.5,
    paddingBottom: 10,
    marginBottom: 14,
  },
  classicName: {
    fontSize: 20,
    lineHeight: 1.15,
    marginBottom: 2,
  },
  classicTitle: {
    fontSize: 10.5,
    color: '#334155',
    marginBottom: 5,
  },
  classicContactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Modern Header
  modernHeader: {
    borderLeftWidth: 3.5,
    paddingLeft: 12,
    marginBottom: 14,
  },
  modernName: {
    fontSize: 21,
    lineHeight: 1.15,
    color: '#0F172A',
    marginBottom: 2,
  },
  modernTitle: {
    fontSize: 10.5,
    marginBottom: 5,
  },
  modernContactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  // Tech Header
  techHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    paddingBottom: 10,
    marginBottom: 14,
  },
  techHeaderLeft: {
    flex: 1,
    paddingRight: 12,
  },
  techHeaderRight: {
    alignItems: 'flex-end',
  },
  techName: {
    fontSize: 20,
    lineHeight: 1.15,
    color: '#0F172A',
    marginBottom: 2,
  },
  techTitle: {
    fontSize: 10.5,
  },
  contactText: {
    fontSize: 8.5,
    color: '#475569',
    textDecoration: 'none',
  },
  contactSeparator: {
    fontSize: 8.5,
    color: '#CBD5E1',
    marginHorizontal: 6,
  },
  // Section Headings
  sectionBlock: {
    marginBottom: 11,
  },
  classicSectionTitle: {
    fontSize: 9.5,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
    borderBottomWidth: 0.75,
    paddingBottom: 3,
    marginBottom: 6,
  },
  modernSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  modernDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginRight: 6,
  },
  modernSectionTitle: {
    fontSize: 9.5,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginRight: 8,
  },
  modernDividerLine: {
    flex: 1,
    height: 0.75,
    backgroundColor: '#E2E8F0',
  },
  techSectionBox: {
    borderLeftWidth: 2.5,
    backgroundColor: '#F1F5F9',
    paddingVertical: 3,
    paddingHorizontal: 7,
    marginBottom: 6,
  },
  techSectionTitle: {
    fontSize: 9.2,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
  },
  // Entry rows
  entryBlock: {
    marginBottom: 7,
  },
  entryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 8,
  },
  entryTitle: {
    fontSize: 9.8,
    color: '#0F172A',
    flex: 1,
  },
  entrySub: {
    fontSize: 9.2,
    color: '#334155',
  },
  entryDate: {
    fontSize: 8.5,
    color: '#475569',
  },
  entryLocation: {
    fontSize: 8.5,
    color: '#64748B',
    marginTop: 1,
  },
  bulletList: {
    marginTop: 3,
    paddingLeft: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 2,
  },
  bulletGlyph: {
    width: 10,
    fontSize: 9,
    color: '#334155',
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.38,
    color: '#334155',
  },
  summaryText: {
    fontSize: 9.2,
    lineHeight: 1.45,
    color: '#334155',
  },
  skillRow: {
    fontSize: 9,
    lineHeight: 1.42,
    color: '#334155',
    marginBottom: 2.5,
  },
  linkText: {
    fontSize: 8.5,
    textDecoration: 'underline',
  },
});

function PdfSectionHeader({ title, template, accentColor, boldFont }) {
  if (template === 'classic') {
    return (
      <Text
        style={[
          styles.classicSectionTitle,
          { color: accentColor, borderBottomColor: accentColor, fontFamily: boldFont },
        ]}
      >
        {title}
      </Text>
    );
  }

  if (template === 'modern') {
    return (
      <View style={styles.modernSectionHeader}>
        <View style={[styles.modernDot, { backgroundColor: accentColor }]} />
        <Text
          style={[
            styles.modernSectionTitle,
            { color: accentColor, fontFamily: boldFont },
          ]}
        >
          {title}
        </Text>
        <View style={styles.modernDividerLine} />
      </View>
    );
  }

  return (
    <View style={[styles.techSectionBox, { borderLeftColor: accentColor }]}>
      <Text
        style={[
          styles.techSectionTitle,
          { color: accentColor, fontFamily: boldFont },
        ]}
      >
        {title}
      </Text>
    </View>
  );
}

export default function ResumePDFDocument({ data, template = 'classic', settings }) {
  const visible = getVisibleResumeContent(data);
  const accentColor = settings?.accentColor || '#0F172A';
  const fontId = settings?.font || 'inter';
  const regularFont = resolveFont(fontId, 'regular');
  const boldFont = resolveFont(fontId, 'bold');
  const italicFont = resolveFont(fontId, 'italic');

  const renderContactItem = (item) =>
    item.href ? (
      <Link key={item.key} src={item.href} style={styles.contactText}>
        {item.label}
      </Link>
    ) : (
      <Text key={item.key} style={styles.contactText}>
        {item.label}
      </Text>
    );

  const renderHeader = () => {
    const { personal, contactItems } = visible;
    if (!personal.fullName && !personal.title && contactItems.length === 0) {
      return null;
    }

    if (template === 'classic') {
      return (
        <View style={[styles.classicHeader, { borderBottomColor: accentColor }]}>
          {personal.fullName ? (
            <Text
              style={[
                styles.classicName,
                { color: accentColor, fontFamily: boldFont },
              ]}
            >
              {personal.fullName}
            </Text>
          ) : null}
          {personal.title ? (
            <Text style={styles.classicTitle}>{personal.title}</Text>
          ) : null}
          {contactItems.length > 0 ? (
            <View style={styles.classicContactRow}>
              {contactItems.map((item, idx) => (
                <View
                  key={item.key}
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                >
                  {idx > 0 ? <Text style={styles.contactSeparator}>|</Text> : null}
                  {renderContactItem(item)}
                </View>
              ))}
            </View>
          ) : null}
        </View>
      );
    }

    if (template === 'modern') {
      return (
        <View style={[styles.modernHeader, { borderLeftColor: accentColor }]}>
          {personal.fullName ? (
            <Text style={[styles.modernName, { fontFamily: boldFont }]}>
              {personal.fullName}
            </Text>
          ) : null}
          {personal.title ? (
            <Text
              style={[
                styles.modernTitle,
                { color: accentColor, fontFamily: boldFont },
              ]}
            >
              {personal.title}
            </Text>
          ) : null}
          {contactItems.length > 0 ? (
            <View style={styles.modernContactRow}>
              {contactItems.map((item, idx) => (
                <View
                  key={item.key}
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                >
                  {idx > 0 ? <Text style={styles.contactSeparator}>/</Text> : null}
                  {renderContactItem(item)}
                </View>
              ))}
            </View>
          ) : null}
        </View>
      );
    }

    return (
      <View style={styles.techHeader}>
        <View style={styles.techHeaderLeft}>
          {personal.fullName ? (
            <Text style={[styles.techName, { fontFamily: boldFont }]}>
              {personal.fullName}
            </Text>
          ) : null}
          {personal.title ? (
            <Text
              style={[
                styles.techTitle,
                { color: accentColor, fontFamily: boldFont },
              ]}
            >
              {personal.title}
            </Text>
          ) : null}
        </View>
        {contactItems.length > 0 ? (
          <View style={styles.techHeaderRight}>
            {contactItems.map((item) => renderContactItem(item))}
          </View>
        ) : null}
      </View>
    );
  };

  const renderSection = (sectionKey) => {
    switch (sectionKey) {
      case 'summary':
        if (!visible.summary) return null;
        return (
          <View key="summary" style={styles.sectionBlock}>
            <PdfSectionHeader
              title={RESUME_SECTION_TITLES.summary}
              template={template}
              accentColor={accentColor}
              boldFont={boldFont}
            />
            <Text style={styles.summaryText}>{visible.summary}</Text>
          </View>
        );

      case 'experience':
        if (visible.experience.length === 0) return null;
        return (
          <View key="experience" style={styles.sectionBlock}>
            <PdfSectionHeader
              title={RESUME_SECTION_TITLES.experience}
              template={template}
              accentColor={accentColor}
              boldFont={boldFont}
            />
            {visible.experience.map((exp) => (
              <View key={exp.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.entryRow}>
                  <Text style={[styles.entryTitle, { fontFamily: boldFont }]}>
                    {exp.role || exp.company}
                    {exp.role && exp.company ? (
                      <Text style={{ fontFamily: regularFont, color: '#334155' }}>
                        {` — ${exp.company}`}
                      </Text>
                    ) : null}
                  </Text>
                  {exp.dateRange ? (
                    <Text style={styles.entryDate}>{exp.dateRange}</Text>
                  ) : null}
                </View>
                {exp.location ? (
                  <Text style={[styles.entryLocation, { fontFamily: italicFont }]}>
                    {exp.location}
                  </Text>
                ) : null}
                {exp.bullets.length > 0 ? (
                  <View style={styles.bulletList}>
                    {exp.bullets.map((bullet, bIdx) => (
                      <View key={bIdx} style={styles.bulletRow}>
                        <Text style={styles.bulletGlyph}>•</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        );

      case 'education':
        if (visible.education.length === 0) return null;
        return (
          <View key="education" style={styles.sectionBlock}>
            <PdfSectionHeader
              title={RESUME_SECTION_TITLES.education}
              template={template}
              accentColor={accentColor}
              boldFont={boldFont}
            />
            {visible.education.map((edu) => (
              <View key={edu.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.entryRow}>
                  <Text style={[styles.entryTitle, { fontFamily: boldFont }]}>
                    {edu.institution}
                  </Text>
                  {edu.graduationYear ? (
                    <Text style={styles.entryDate}>{edu.graduationYear}</Text>
                  ) : null}
                </View>
                {edu.degreeLine || edu.gpa ? (
                  <Text style={styles.entrySub}>
                    {edu.degreeLine}
                    {edu.degreeLine && edu.gpa ? ' | ' : ''}
                    {edu.gpa ? `GPA / Score: ${edu.gpa}` : ''}
                  </Text>
                ) : null}
              </View>
            ))}
          </View>
        );

      case 'projects':
        if (visible.projects.length === 0) return null;
        return (
          <View key="projects" style={styles.sectionBlock}>
            <PdfSectionHeader
              title={RESUME_SECTION_TITLES.projects}
              template={template}
              accentColor={accentColor}
              boldFont={boldFont}
            />
            {visible.projects.map((proj) => (
              <View key={proj.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.entryRow}>
                  <Text style={[styles.entryTitle, { fontFamily: boldFont }]}>
                    {proj.name}
                    {proj.techStack ? (
                      <Text style={{ fontFamily: regularFont, color: '#475569' }}>
                        {` (${proj.techStack})`}
                      </Text>
                    ) : null}
                  </Text>
                  {proj.linkHref ? (
                    <Link
                      src={proj.linkHref}
                      style={[styles.linkText, { color: accentColor }]}
                    >
                      {proj.linkDisplay}
                    </Link>
                  ) : null}
                </View>
                {proj.bullets.length > 0 ? (
                  <View style={styles.bulletList}>
                    {proj.bullets.map((bullet, bIdx) => (
                      <View key={bIdx} style={styles.bulletRow}>
                        <Text style={styles.bulletGlyph}>•</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        );

      case 'skills':
        if (visible.skills.length === 0) return null;
        return (
          <View key="skills" style={styles.sectionBlock}>
            <PdfSectionHeader
              title={
                template === 'tech'
                  ? 'Technical Skills'
                  : RESUME_SECTION_TITLES.skills
              }
              template={template}
              accentColor={accentColor}
              boldFont={boldFont}
            />
            {visible.skills.map((group) => (
              <Text key={group.id} style={styles.skillRow}>
                {group.category ? (
                  <Text style={{ fontFamily: boldFont, color: '#0F172A' }}>
                    {`${group.category}: `}
                  </Text>
                ) : null}
                {group.items.join(', ')}
              </Text>
            ))}
          </View>
        );

      case 'certifications':
        if (visible.certifications.length === 0) return null;
        return (
          <View key="certifications" style={styles.sectionBlock}>
            <PdfSectionHeader
              title={RESUME_SECTION_TITLES.certifications}
              template={template}
              accentColor={accentColor}
              boldFont={boldFont}
            />
            {visible.certifications.map((cert) => (
              <View key={cert.id} style={[styles.entryRow, { marginBottom: 3 }]} wrap={false}>
                <Text style={{ flex: 1, fontSize: 9, color: '#334155' }}>
                  <Text style={{ fontFamily: boldFont, color: '#0F172A' }}>
                    {cert.title}
                  </Text>
                  {cert.issuer ? ` — ${cert.issuer}` : ''}
                  {cert.linkHref ? '  ' : ''}
                  {cert.linkHref ? (
                    <Link
                      src={cert.linkHref}
                      style={[styles.linkText, { color: accentColor }]}
                    >
                      {cert.linkDisplay}
                    </Link>
                  ) : null}
                </Text>
                {cert.year ? <Text style={styles.entryDate}>{cert.year}</Text> : null}
              </View>
            ))}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <Document
      title={
        visible.personal.fullName
          ? `${visible.personal.fullName} - Resume`
          : 'ResuCraft Resume'
      }
      author={visible.personal.fullName || 'ResuCraft'}
      creator="ResuCraft"
      producer="ResuCraft Client-Side PDF Engine"
    >
      <Page size="A4" style={[styles.page, { fontFamily: regularFont }]}>
        {renderHeader()}
        {visible.sectionOrder.map(renderSection)}
      </Page>
    </Document>
  );
}
