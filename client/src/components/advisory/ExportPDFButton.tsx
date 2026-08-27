import React, { useState } from 'react';
import { exportAdvisoryToPdf } from '../../utils/pdfExport';
import { Download, FileText, Check } from 'lucide-react';
import { Button } from '../common/Button';

interface ExportPDFButtonProps {
  elementId: string;
  filename: string;
}

export const ExportPDFButton: React.FC<ExportPDFButtonProps> = ({ elementId, filename }) => {
  const [exporting, setExporting] = useState<boolean>(false);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const handleExport = async () => {
    try {
      setExporting(true);
      await exportAdvisoryToPdf(elementId, filename);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch (err) {
      console.error('PDF export error:', err);
      alert('Failed to generate PDF report. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleExport}
      isLoading={exporting}
      leftIcon={downloaded ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
    >
      {downloaded ? 'Downloaded PDF' : 'Export PDF Report'}
    </Button>
  );
};
