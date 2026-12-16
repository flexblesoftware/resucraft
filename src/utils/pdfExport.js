import { createElement } from 'react';
import { pdf } from '@react-pdf/renderer';
import ResumePDFDocument from '../pdf/ResumePDFDocument';
import { sanitizeFilename } from './validation';

export async function downloadResumePdf(resumeData, activeTemplate, settings) {
  const blob = await pdf(
    createElement(ResumePDFDocument, {
      data: resumeData,
      template: activeTemplate,
      settings,
    })
  ).toBlob();

  const filename = sanitizeFilename(resumeData?.personal?.fullName);
  const url = URL.createObjectURL(blob);

  try {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.rel = 'noopener';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  } finally {
    // Allow the browser download manager to consume the object URL before revoking
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return filename;
}
