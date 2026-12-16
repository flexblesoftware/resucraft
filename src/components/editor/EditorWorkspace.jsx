import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eye, Loader2, PenLine } from 'lucide-react';
import ResumeEditorForm from './ResumeEditorForm';
import PreviewWorkspace from '../preview/PreviewWorkspace';

export default function EditorWorkspace({ onDownloadPdf, isDownloading }) {
  const [mobileView, setMobileView] = useState('editor');

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col overflow-hidden bg-slate-100 dark:bg-slate-950">
      {/* Mobile / Tablet Segmented View Switcher (< lg) */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 lg:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="grid w-full grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMobileView('editor')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
              mobileView === 'editor'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>Editor</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
              mobileView === 'preview'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {/* Desktop Split-Screen Workspace (>= lg) */}
      <div className="hidden h-full flex-1 overflow-hidden lg:flex">
        <section
          aria-label="Resume Form Editor"
          className="h-full w-[46%] min-w-[420px] border-r border-slate-200 dark:border-slate-800"
        >
          <ResumeEditorForm />
        </section>

        <section aria-label="Live A4 Preview" className="h-full flex-1">
          <PreviewWorkspace
            onDownloadPdf={onDownloadPdf}
            isDownloading={isDownloading}
          />
        </section>
      </div>

      {/* Mobile / Tablet Animated Panel (< lg) */}
      <div className="relative flex-1 overflow-hidden pb-16 lg:hidden">
        <AnimatePresence mode="wait">
          {mobileView === 'editor' ? (
            <motion.div
              key="mobile-editor"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              <ResumeEditorForm />
            </motion.div>
          ) : (
            <motion.div
              key="mobile-preview"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              <PreviewWorkspace
                onDownloadPdf={onDownloadPdf}
                isDownloading={isDownloading}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Sticky Bottom Action Bar (< lg) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <button
          type="button"
          onClick={() =>
            setMobileView((prev) => (prev === 'editor' ? 'preview' : 'editor'))
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
        >
          {mobileView === 'editor' ? (
            <>
              <Eye className="h-3.5 w-3.5" />
              <span>Preview A4</span>
            </>
          ) : (
            <>
              <PenLine className="h-3.5 w-3.5" />
              <span>Edit Form</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onDownloadPdf}
          disabled={isDownloading}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          <span>{isDownloading ? 'Generating PDF...' : 'Download PDF'}</span>
        </button>
      </div>
    </div>
  );
}
