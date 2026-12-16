import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  FolderGit2,
  GraduationCap,
  ListOrdered,
  Plus,
  User,
  X,
} from 'lucide-react';
import { RESUME_SECTION_TITLES, SECTION_LABELS } from '../../constants/options';
import { useResume } from '../../context/ResumeContext';
import { BulletListEditor, FormInput, ReorderCard } from './FormPrimitives';

const EDITOR_TABS = [
  { id: 'personal', label: SECTION_LABELS.personal, icon: User },
  { id: 'summary', label: SECTION_LABELS.summary, icon: FileText },
  { id: 'experience', label: SECTION_LABELS.experience, icon: Briefcase },
  { id: 'education', label: SECTION_LABELS.education, icon: GraduationCap },
  { id: 'projects', label: SECTION_LABELS.projects, icon: FolderGit2 },
  { id: 'skills', label: SECTION_LABELS.skills, icon: Code2 },
  { id: 'certifications', label: SECTION_LABELS.certifications, icon: Award },
  { id: 'order', label: SECTION_LABELS.order, icon: ListOrdered },
];

function SkillGroupCard({ group, index, total, onUpdate, onRemove, onMoveUp, onMoveDown }) {
  const [skillDraft, setSkillDraft] = useState('');

  const commitSkill = () => {
    const rawParts = skillDraft
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (rawParts.length === 0) return;
    const existing = new Set(group.items.map((s) => s.toLowerCase()));
    const merged = [...group.items];
    for (const part of rawParts) {
      if (!existing.has(part.toLowerCase())) {
        merged.push(part);
        existing.add(part.toLowerCase());
      }
    }
    onUpdate({ items: merged });
    setSkillDraft('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commitSkill();
    }
  };

  const removeChip = (chipIndex) => {
    onUpdate({ items: group.items.filter((_, i) => i !== chipIndex) });
  };

  return (
    <ReorderCard
      title={group.category.trim() || `Skill Category ${index + 1}`}
      index={index}
      total={total}
      onMoveUp={onMoveUp}
      onMoveDown={onMoveDown}
      onRemove={onRemove}
    >
      <div className="space-y-3">
        <FormInput
          label="Category Name"
          value={group.category}
          onChange={(val) => onUpdate({ category: val })}
          placeholder="Category (e.g. Languages, Frameworks, Tools)"
        />

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Add Skills (press Enter or comma)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={skillDraft}
              onChange={(e) => setSkillDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a skill and press Enter"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
            />
            <button
              type="button"
              onClick={commitSkill}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {group.items.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {group.items.map((skill, chipIdx) => (
              <span
                key={`${skill}-${chipIdx}`}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => removeChip(chipIdx)}
                  className="rounded-full p-0.5 text-slate-400 transition-colors hover:bg-slate-200 hover:text-rose-600 dark:hover:bg-slate-700 dark:hover:text-rose-400"
                  aria-label={`Remove ${skill}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </ReorderCard>
  );
}

function EmptySectionBox({ title, description, actionLabel, onAction }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{title}</p>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{description}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>{actionLabel}</span>
      </button>
    </div>
  );
}

export default function ResumeEditorForm() {
  const [activeTab, setActiveTab] = useState('personal');
  const {
    resumeData,
    updatePersonal,
    updateSummary,
    addExperience,
    updateExperience,
    removeExperience,
    moveExperience,
    addEducation,
    updateEducation,
    removeEducation,
    moveEducation,
    addProject,
    updateProject,
    removeProject,
    moveProject,
    addSkillGroup,
    updateSkillGroup,
    removeSkillGroup,
    moveSkillGroup,
    addCertification,
    updateCertification,
    removeCertification,
    moveCertification,
    moveSection,
  } = useResume();

  const currentTabIndex = EDITOR_TABS.findIndex((t) => t.id === activeTab);
  const summaryCharCount = resumeData.summary.length;

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-slate-950">
      {/* Section Tabs */}
      <div className="border-b border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {EDITOR_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="space-y-4"
          >
            {activeTab === 'personal' && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Personal Information
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Leave any optional link blank and it will remain hidden on your resume.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <FormInput
                    label="Full Name"
                    value={resumeData.personal.fullName}
                    onChange={(val) => updatePersonal('fullName', val)}
                    placeholder="Your full name"
                  />
                  <FormInput
                    label="Professional Title"
                    value={resumeData.personal.title}
                    onChange={(val) => updatePersonal('title', val)}
                    placeholder="Target role or headline"
                  />
                  <FormInput
                    label="Email Address"
                    type="email"
                    value={resumeData.personal.email}
                    onChange={(val) => updatePersonal('email', val)}
                    placeholder="Email address"
                  />
                  <FormInput
                    label="Phone Number"
                    type="tel"
                    value={resumeData.personal.phone}
                    onChange={(val) => updatePersonal('phone', val)}
                    placeholder="Phone number"
                  />
                  <FormInput
                    label="Location"
                    value={resumeData.personal.location}
                    onChange={(val) => updatePersonal('location', val)}
                    placeholder="City, State or Country"
                  />
                  <FormInput
                    label="Portfolio / Website URL"
                    type="url"
                    value={resumeData.personal.website}
                    onChange={(val) => updatePersonal('website', val)}
                    placeholder="https://your-portfolio-url"
                  />
                  <FormInput
                    label="LinkedIn URL"
                    type="url"
                    value={resumeData.personal.linkedin}
                    onChange={(val) => updatePersonal('linkedin', val)}
                    placeholder="https://linkedin.com/in/username"
                  />
                  <FormInput
                    label="GitHub URL"
                    type="url"
                    value={resumeData.personal.github}
                    onChange={(val) => updatePersonal('github', val)}
                    placeholder="https://github.com/username"
                  />
                </div>
              </div>
            )}

            {activeTab === 'summary' && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Professional Summary
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Summarize your core experience, domain strengths, and target focus.
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      summaryCharCount > 600
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {summaryCharCount} chars
                  </span>
                </div>

                <textarea
                  rows={6}
                  value={resumeData.summary}
                  onChange={(e) => updateSummary(e.target.value)}
                  placeholder="Write a concise 2-4 sentence summary of your background and impact..."
                  className="mt-4 w-full resize-y rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:ring-sky-400/20"
                />
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Work Experience
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      List roles in reverse chronological order.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addExperience}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Experience</span>
                  </button>
                </div>

                {resumeData.experience.length === 0 ? (
                  <EmptySectionBox
                    title="No work experience added yet"
                    description="Add internships, full-time roles, or relevant part-time positions."
                    actionLabel="Add First Role"
                    onAction={addExperience}
                  />
                ) : (
                  resumeData.experience.map((exp, idx) => (
                    <ReorderCard
                      key={exp.id}
                      title={
                        exp.role.trim() || exp.company.trim()
                          ? `${exp.role || 'Role'}${exp.company ? ` — ${exp.company}` : ''}`
                          : `Experience Entry ${idx + 1}`
                      }
                      index={idx}
                      total={resumeData.experience.length}
                      onMoveUp={() => moveExperience(idx, 'up')}
                      onMoveDown={() => moveExperience(idx, 'down')}
                      onRemove={() => removeExperience(exp.id)}
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormInput
                          label="Role / Job Title"
                          value={exp.role}
                          onChange={(val) => updateExperience(exp.id, { role: val })}
                          placeholder="Position title"
                        />
                        <FormInput
                          label="Company / Organization"
                          value={exp.company}
                          onChange={(val) => updateExperience(exp.id, { company: val })}
                          placeholder="Organization name"
                        />
                        <FormInput
                          label="Location"
                          value={exp.location}
                          onChange={(val) => updateExperience(exp.id, { location: val })}
                          placeholder="City, Country or Remote"
                        />
                        <FormInput
                          label="Start Date"
                          value={exp.startDate}
                          onChange={(val) => updateExperience(exp.id, { startDate: val })}
                          placeholder="Month Year"
                        />
                        <FormInput
                          label="End Date"
                          value={exp.isCurrent ? 'Present' : exp.endDate}
                          onChange={(val) =>
                            updateExperience(exp.id, { endDate: val, isCurrent: false })
                          }
                          placeholder="Month Year"
                        />
                        <div className="flex items-end pb-2">
                          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                            <input
                              type="checkbox"
                              checked={exp.isCurrent}
                              onChange={(e) =>
                                updateExperience(exp.id, { isCurrent: e.target.checked })
                              }
                              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 dark:border-slate-600 dark:bg-slate-800"
                            />
                            <span>Currently working here (Present)</span>
                          </label>
                        </div>
                      </div>

                      <div className="mt-3.5">
                        <BulletListEditor
                          label="Key Achievements & Responsibilities"
                          bullets={exp.bullets}
                          onChange={(bullets) => updateExperience(exp.id, { bullets })}
                          placeholder="Describe measurable impact, actions taken, and technologies used..."
                        />
                      </div>
                    </ReorderCard>
                  ))
                )}
              </div>
            )}

            {activeTab === 'education' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Education
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Add degrees, diplomas, or academic credentials.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addEducation}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Education</span>
                  </button>
                </div>

                {resumeData.education.length === 0 ? (
                  <EmptySectionBox
                    title="No education entries added yet"
                    description="Add your university, college, or relevant academic program."
                    actionLabel="Add Education"
                    onAction={addEducation}
                  />
                ) : (
                  resumeData.education.map((edu, idx) => (
                    <ReorderCard
                      key={edu.id}
                      title={edu.institution.trim() || `Education Entry ${idx + 1}`}
                      index={idx}
                      total={resumeData.education.length}
                      onMoveUp={() => moveEducation(idx, 'up')}
                      onMoveDown={() => moveEducation(idx, 'down')}
                      onRemove={() => removeEducation(edu.id)}
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormInput
                          label="Institution"
                          value={edu.institution}
                          onChange={(val) => updateEducation(edu.id, { institution: val })}
                          placeholder="University or school name"
                        />
                        <FormInput
                          label="Degree"
                          value={edu.degree}
                          onChange={(val) => updateEducation(edu.id, { degree: val })}
                          placeholder="Degree (e.g. B.Tech, M.S., B.A.)"
                        />
                        <FormInput
                          label="Field of Study"
                          value={edu.field}
                          onChange={(val) => updateEducation(edu.id, { field: val })}
                          placeholder="Major or specialization"
                        />
                        <FormInput
                          label="Graduation Year"
                          value={edu.graduationYear}
                          onChange={(val) =>
                            updateEducation(edu.id, { graduationYear: val })
                          }
                          placeholder="Year or date range"
                        />
                        <FormInput
                          label="GPA / Percentage (Optional)"
                          value={edu.gpa}
                          onChange={(val) => updateEducation(edu.id, { gpa: val })}
                          placeholder="GPA or grade"
                        />
                      </div>
                    </ReorderCard>
                  ))
                )}
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Projects
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Showcase technical builds, research, or portfolio deliverables.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addProject}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Project</span>
                  </button>
                </div>

                {resumeData.projects.length === 0 ? (
                  <EmptySectionBox
                    title="No projects added yet"
                    description="Add personal, academic, or open-source projects with stack and links."
                    actionLabel="Add Project"
                    onAction={addProject}
                  />
                ) : (
                  resumeData.projects.map((proj, idx) => (
                    <ReorderCard
                      key={proj.id}
                      title={proj.name.trim() || `Project Entry ${idx + 1}`}
                      index={idx}
                      total={resumeData.projects.length}
                      onMoveUp={() => moveProject(idx, 'up')}
                      onMoveDown={() => moveProject(idx, 'down')}
                      onRemove={() => removeProject(proj.id)}
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormInput
                          label="Project Name"
                          value={proj.name}
                          onChange={(val) => updateProject(proj.id, { name: val })}
                          placeholder="Project title"
                        />
                        <FormInput
                          label="Tech Stack"
                          value={proj.techStack}
                          onChange={(val) => updateProject(proj.id, { techStack: val })}
                          placeholder="Comma-separated technologies"
                        />
                        <div className="sm:col-span-2">
                          <FormInput
                            label="Live Demo / Repository Link"
                            type="url"
                            value={proj.link}
                            onChange={(val) => updateProject(proj.id, { link: val })}
                            placeholder="https://github.com/username/repository"
                          />
                        </div>
                      </div>

                      <div className="mt-3.5">
                        <BulletListEditor
                          label="Description & Outcomes"
                          bullets={proj.bullets}
                          onChange={(bullets) => updateProject(proj.id, { bullets })}
                          placeholder="Explain architecture, problem solved, and measurable results..."
                        />
                      </div>
                    </ReorderCard>
                  ))
                )}
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Skills
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Group skills by category for rapid ATS keyword matching.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addSkillGroup}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Skill Group</span>
                  </button>
                </div>

                {resumeData.skills.length === 0 ? (
                  <EmptySectionBox
                    title="No skill categories added yet"
                    description="Create categories such as Languages, Frameworks, or Tools and add skill chips."
                    actionLabel="Add Skill Group"
                    onAction={addSkillGroup}
                  />
                ) : (
                  resumeData.skills.map((group, idx) => (
                    <SkillGroupCard
                      key={group.id}
                      group={group}
                      index={idx}
                      total={resumeData.skills.length}
                      onUpdate={(patch) => updateSkillGroup(group.id, patch)}
                      onRemove={() => removeSkillGroup(group.id)}
                      onMoveUp={() => moveSkillGroup(idx, 'up')}
                      onMoveDown={() => moveSkillGroup(idx, 'down')}
                    />
                  ))
                )}
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      Certifications & Achievements
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Optional credentials, licenses, awards, or honors.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addCertification}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Entry</span>
                  </button>
                </div>

                {resumeData.certifications.length === 0 ? (
                  <EmptySectionBox
                    title="No certifications or achievements added"
                    description="Add industry certifications, competition placements, or awards."
                    actionLabel="Add Certification"
                    onAction={addCertification}
                  />
                ) : (
                  resumeData.certifications.map((cert, idx) => (
                    <ReorderCard
                      key={cert.id}
                      title={cert.title.trim() || `Entry ${idx + 1}`}
                      index={idx}
                      total={resumeData.certifications.length}
                      onMoveUp={() => moveCertification(idx, 'up')}
                      onMoveDown={() => moveCertification(idx, 'down')}
                      onRemove={() => removeCertification(cert.id)}
                    >
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <FormInput
                          label="Certification / Achievement Title"
                          value={cert.title}
                          onChange={(val) => updateCertification(cert.id, { title: val })}
                          placeholder="Certificate or award name"
                        />
                        <FormInput
                          label="Issuing Organization"
                          value={cert.issuer}
                          onChange={(val) => updateCertification(cert.id, { issuer: val })}
                          placeholder="Issuer or organization"
                        />
                        <FormInput
                          label="Year / Date"
                          value={cert.year}
                          onChange={(val) => updateCertification(cert.id, { year: val })}
                          placeholder="Year earned"
                        />
                        <FormInput
                          label="Credential URL (Optional)"
                          type="url"
                          value={cert.link}
                          onChange={(val) => updateCertification(cert.id, { link: val })}
                          placeholder="https://credential-verification-url"
                        />
                      </div>
                    </ReorderCard>
                  ))
                )}
              </div>
            )}

            {activeTab === 'order' && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  Section Order Control
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Move major resume sections up or down to prioritize what recruiters see first.
                  Empty sections remain hidden automatically.
                </p>

                <div className="mt-4 space-y-2">
                  {resumeData.sectionOrder.map((sectionKey, idx) => (
                    <div
                      key={sectionKey}
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                          {RESUME_SECTION_TITLES[sectionKey] || sectionKey}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveSection(idx, 'up')}
                          disabled={idx === 0}
                          className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                          aria-label={`Move ${sectionKey} up`}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSection(idx, 'down')}
                          disabled={idx === resumeData.sectionOrder.length - 1}
                          className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                          aria-label={`Move ${sectionKey} down`}
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step Footer Navigation */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/90">
        <button
          type="button"
          onClick={() => {
            if (currentTabIndex > 0) {
              setActiveTab(EDITOR_TABS[currentTabIndex - 1].id);
            }
          }}
          disabled={currentTabIndex <= 0}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Previous</span>
        </button>

        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Step {currentTabIndex + 1} of {EDITOR_TABS.length}
        </span>

        <button
          type="button"
          onClick={() => {
            if (currentTabIndex < EDITOR_TABS.length - 1) {
              setActiveTab(EDITOR_TABS[currentTabIndex + 1].id);
            }
          }}
          disabled={currentTabIndex >= EDITOR_TABS.length - 1}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
