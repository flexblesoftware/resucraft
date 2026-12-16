import { useEffect, useRef, useState } from 'react';
import { Download, Loader2, Maximize2, Palette, Type, LayoutTemplate } from 'lucide-react';
import { ACCENT_COLORS, FONT_OPTIONS, TEMPLATES } from '../../constants/options';
import { useResume } from '../../context/ResumeContext';
import ResumePreviewPaper from './ResumePreviewPaper';

const A4_WIDTH_PX = 794;
const A4_MIN_HEIGHT_PX = 1123;

export default function PreviewWorkspace({ onDownloadPdf, isDownloading }) {
  const { resumeData, settings, updateSettings } = useResume();
  const containerRef = useRef(null);
  const [zoomMode, setZoomMode] = useState('fit');
  const [fitScale, setFitScale] = useState(0.75);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = Math.max(240, el.clientWidth - 32);
      const calculated = Math.min(1, availableWidth / A4_WIDTH_PX);
      setFitScale(Number(calculated.toFixed(3)));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeScale =
    zoomMode === 'fit' ? fitScale : zoomMode === '75' ? 0.75 : 1;

  return (
    <div className="flex h-full flex-col bg-slate-200/70 dark:bg-slate-900">
      {/* Quick Customization & Zoom Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/90">
        <div className="flex flex-wrap items-center gap-2">
          {/* Template Switcher */}
          <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <LayoutTemplate className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
            <select
              value={settings.template}
              onChange={(e) => updateSettings({ template: e.target.value })}
              className="bg-transparent pr-1 text-xs font-medium focus:outline-none dark:bg-slate-900"
              aria-label="Select resume template"
            >
              {TEMPLATES.map((tpl) => (
                <option key={tpl.id} value={tpl.id}>
                  {tpl.name}
                </option>
              ))}
            </select>
          </label>

          {/* Font Selector */}
          <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <Type className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
            <select
              value={settings.font}
              onChange={(e) => updateSettings({ font: e.target.value })}
              className="bg-transparent pr-1 text-xs font-medium focus:outline-none dark:bg-slate-900"
              aria-label="Select resume typography"
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font.id} value={font.id}>
                  {font.name}
                </option>
              ))}
            </select>
          </label>

          {/* Accent Color Picker */}
          <div
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
            role="group"
            aria-label="Accent color palette"
          >
            <Palette className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
            <div className="flex items-center gap-1.5">
              {ACCENT_COLORS.map((color) => {
                const selected = settings.accentColor === color.hex;
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => updateSettings({ accentColor: color.hex })}
                    title={color.name}
                    aria-label={`Select ${color.name} accent color`}
                    className={`h-4 w-4 rounded-full border transition-transform ${
                      selected
                        ? 'scale-110 border-slate-900 ring-2 ring-slate-900/25 dark:border-white dark:ring-white/30'
                        : 'border-white/60 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Zoom & Download */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-700 dark:bg-slate-900">
            {[
              { id: 'fit', label: 'Fit' },
              { id: '75', label: '75%' },
              { id: '100', label: '100%' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setZoomMode(option.id)}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                  zoomMode === option.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {option.id === 'fit' && <Maximize2 className="h-3 w-3" />}
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isDownloading}
            className="hidden items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 sm:inline-flex lg:hidden dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {isDownloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Scrollable A4 Canvas */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-6"
      >
        <div
          className="mx-auto transition-all duration-150"
          style={{
            width: `${A4_WIDTH_PX * activeScale}px`,
            minHeight: `${A4_MIN_HEIGHT_PX * activeScale}px`,
          }}
        >
          <div
            style={{
              width: `${A4_WIDTH_PX}px`,
              transform: `scale(${activeScale})`,
              transformOrigin: 'top left',
            }}
          >
            <ResumePreviewPaper data={resumeData} settings={settings} />
          </div>
        </div>
      </div>
    </div>
  );
}
