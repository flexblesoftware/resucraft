import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Check,
  Download,
  FileText,
  Loader2,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  FileJson,
  LayoutGrid,
} from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import ConfirmModal from '../ui/ConfirmModal';

export default function Navbar({ onDownloadPdf, isDownloading }) {
  const location = useLocation();
  const isEditor = location.pathname === '/editor';
  const fileInputRef = useRef(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const {
    theme,
    toggleTheme,
    exportJsonBackup,
    importJsonBackup,
    resetAllData,
    lastSavedAt,
  } = useResume();

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await importJsonBackup(file);
    event.target.value = '';
  };

  const formattedTime = lastSavedAt
    ? lastSavedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90 dark:text-white"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950">
                <FileText className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight leading-none">
                  ResuCraft
                </span>
                <span className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-500 sm:block dark:text-slate-400">
                  Zero-Backend ATS Builder
                </span>
              </div>
            </Link>

            {isEditor && (
              <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 md:flex dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                <Check className="h-3 w-3" />
                <span>Saved locally {formattedTime ? `at ${formattedTime}` : ''}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {isEditor ? (
              <>
                <Link
                  to="/"
                  className="hidden items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  title="Browse templates"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Templates</span>
                </Link>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  title="Import JSON backup"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Import</span>
                </button>

                <button
                  type="button"
                  onClick={exportJsonBackup}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  title="Export JSON backup"
                >
                  <FileJson className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Export</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:border-slate-700 dark:text-rose-400 dark:hover:bg-rose-950/50"
                  title="Clear all resume data"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">Reset</span>
                </button>

                <button
                  type="button"
                  onClick={onDownloadPdf}
                  disabled={isDownloading}
                  className="hidden items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 lg:inline-flex dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  {isDownloading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
                </button>
              </>
            ) : (
              <Link
                to="/editor"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Open Editor</span>
              </Link>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <ConfirmModal
        isOpen={confirmResetOpen}
        title="Clear all resume data?"
        message="This will erase all personal details, experience, education, projects, skills, and certifications stored in your browser. Export a JSON backup first if you want to keep a copy."
        confirmLabel="Clear Data"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetAllData();
          setConfirmResetOpen(false);
        }}
      />
    </>
  );
}
