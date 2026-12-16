import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  HardDrive,
  Lock,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { TEMPLATES } from '../../constants/options';
import { useResume } from '../../context/ResumeContext';

function TemplateSchematic({ templateId }) {
  if (templateId === 'classic') {
    return (
      <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 text-slate-800 shadow-sm">
        <div>
          <div className="flex flex-col items-center border-b-2 border-slate-900 pb-2.5">
            <div className="h-3 w-32 rounded bg-slate-900" />
            <div className="mt-1.5 h-2 w-24 rounded bg-slate-400" />
            <div className="mt-2 flex gap-2">
              <div className="h-1.5 w-12 rounded bg-slate-300" />
              <div className="h-1.5 w-12 rounded bg-slate-300" />
              <div className="h-1.5 w-12 rounded bg-slate-300" />
            </div>
          </div>
          <div className="mt-3 space-y-2.5">
            <div>
              <div className="border-b border-slate-300 pb-0.5 text-[8px] font-bold uppercase tracking-widest text-slate-800">
                Summary
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-5/6 rounded bg-slate-200" />
              </div>
            </div>
            <div>
              <div className="border-b border-slate-300 pb-0.5 text-[8px] font-bold uppercase tracking-widest text-slate-800">
                Experience
              </div>
              <div className="mt-1.5 flex justify-between">
                <div className="h-2 w-24 rounded bg-slate-700" />
                <div className="h-1.5 w-12 rounded bg-slate-400" />
              </div>
              <div className="mt-1.5 space-y-1 pl-2">
                <div className="h-1.5 w-11/12 rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
              </div>
            </div>
            <div>
              <div className="border-b border-slate-300 pb-0.5 text-[8px] font-bold uppercase tracking-widest text-slate-800">
                Education
              </div>
              <div className="mt-1.5 flex justify-between">
                <div className="h-2 w-28 rounded bg-slate-700" />
                <div className="h-1.5 w-10 rounded bg-slate-400" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-2 border-t border-slate-100 pt-2 text-center text-[9px] font-medium text-slate-400">
          Single-Column Serif / Classic Hierarchy
        </div>
      </div>
    );
  }

  if (templateId === 'modern') {
    return (
      <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 text-slate-800 shadow-sm">
        <div>
          <div className="border-l-4 border-sky-700 pl-2.5">
            <div className="h-3 w-28 rounded bg-slate-900" />
            <div className="mt-1.5 h-2 w-20 rounded bg-sky-700/70" />
            <div className="mt-2 flex gap-2">
              <div className="h-1.5 w-14 rounded bg-slate-300" />
              <div className="h-1.5 w-14 rounded bg-slate-300" />
            </div>
          </div>
          <div className="mt-3.5 space-y-3">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-700" />
                <span className="text-[8px] font-bold uppercase tracking-wider text-sky-800">
                  Work Experience
                </span>
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-2 w-28 rounded bg-slate-700" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-700" />
                <span className="text-[8px] font-bold uppercase tracking-wider text-sky-800">
                  Skills
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                <div className="h-2.5 w-10 rounded bg-slate-100" />
                <div className="h-2.5 w-12 rounded bg-slate-100" />
                <div className="h-2.5 w-9 rounded bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-2 border-t border-slate-100 pt-2 text-center text-[9px] font-medium text-slate-400">
          Left-Aligned Accent & Clean Dividers
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 text-slate-800 shadow-sm">
      <div>
        <div className="flex items-start justify-between border-b border-slate-200 pb-2.5">
          <div>
            <div className="h-3 w-28 rounded bg-slate-900" />
            <div className="mt-1.5 h-2 w-24 rounded bg-emerald-700/80" />
          </div>
          <div className="space-y-1 text-right">
            <div className="ml-auto h-1.5 w-16 rounded bg-slate-300" />
            <div className="ml-auto h-1.5 w-14 rounded bg-slate-300" />
          </div>
        </div>
        <div className="mt-3 space-y-2.5">
          <div>
            <div className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-900">
              Technical Skills
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-200" />
              <div className="h-1.5 w-5/6 rounded bg-slate-200" />
            </div>
          </div>
          <div>
            <div className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-slate-900">
              Projects
            </div>
            <div className="mt-1.5 flex justify-between">
              <div className="h-2 w-24 rounded bg-slate-800" />
              <div className="h-1.5 w-14 rounded bg-emerald-600/60" />
            </div>
            <div className="mt-1 space-y-1">
              <div className="h-1.5 w-11/12 rounded bg-slate-200" />
              <div className="h-1.5 w-3/4 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 border-t border-slate-100 pt-2 text-center text-[9px] font-medium text-slate-400">
        Skills & Projects Forward Structure
      </div>
    </div>
  );
}

const FEATURES = [
  {
    icon: Lock,
    title: 'Zero Backend & Private',
    description: 'All resume data stays in your browser storage. Nothing is uploaded or tracked.',
  },
  {
    icon: FileCheck2,
    title: 'Real Vector ATS PDFs',
    description: 'Generated natively with selectable text nodes so Applicant Tracking Systems parse cleanly.',
  },
  {
    icon: HardDrive,
    title: 'Auto-Save & JSON Backup',
    description: 'Instant local persistence plus portable JSON export and import whenever you switch devices.',
  },
  {
    icon: Sliders,
    title: 'Full Section Control',
    description: 'Reorder sections, customize accent colors, switch typography, and preview live on A4.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { updateSettings, settings, hasContent } = useResume();

  const handleSelectTemplate = (templateId) => {
    updateSettings({ template: templateId });
    navigate('/editor');
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>100% Free, No Login, No Watermark, ATS-Friendly</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Craft an ATS-Ready Resume Directly in Your Browser
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            ResuCraft is a clean, privacy-first resume builder with real-time A4 preview,
            customizable section ordering, JSON backup portability, and genuine selectable-text
            PDF export.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/editor')}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>{hasContent ? 'Continue Editing Draft' : 'Start Building Free'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#templates"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <span>Choose a Template</span>
            </a>
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-sky-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {feature.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </section>

      {/* Template Showcase */}
      <section id="templates" className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6">
        <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Select an ATS-Friendly Template
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Switch between templates anytime inside the editor without losing any entered data.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TEMPLATES.map((template, idx) => {
            const isActive = settings.template === template.id;
            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.08 * idx }}
                whileHover={{ y: -4 }}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-shadow ${
                  isActive
                    ? 'border-slate-900 bg-white shadow-lg ring-1 ring-slate-900/10 dark:border-sky-400 dark:bg-slate-900 dark:ring-sky-400/20'
                    : 'border-slate-200 bg-white shadow-sm hover:shadow-md dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div>
                  <div className="h-56 w-full overflow-hidden rounded-xl bg-slate-100 p-3 dark:bg-slate-800/70">
                    <TemplateSchematic templateId={template.id} />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {template.name}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {template.subtitle}
                      </p>
                    </div>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        Active
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {template.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTemplate(template.id)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-sky-500 dark:hover:text-slate-950"
                >
                  <span>Use {template.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
