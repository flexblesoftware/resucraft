import { useCallback, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingPage from './components/landing/LandingPage';
import EditorWorkspace from './components/editor/EditorWorkspace';
import ToastContainer from './components/ui/ToastContainer';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { downloadResumePdf } from './utils/pdfExport';

function AppShell() {
  const { resumeData, settings, addToast } = useResume();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = useCallback(async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const filename = await downloadResumePdf(
        resumeData,
        settings.template,
        settings
      );
      addToast(`Downloaded ${filename}`);
    } catch (err) {
      addToast(
        err instanceof Error
          ? `PDF export failed: ${err.message}`
          : 'PDF export failed. Please try again.',
        'error'
      );
    } finally {
      setIsDownloading(false);
    }
  }, [isDownloading, resumeData, settings, addToast]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar onDownloadPdf={handleDownloadPdf} isDownloading={isDownloading} />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/editor"
            element={
              <EditorWorkspace
                onDownloadPdf={handleDownloadPdf}
                isDownloading={isDownloading}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ResumeProvider>
        <AppShell />
      </ResumeProvider>
    </HashRouter>
  );
}
