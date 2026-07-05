import { useState, useEffect, useCallback } from 'react';
import * as reportRepository from '../../utils/reportRepository';
import { ReportsList } from '../../components/reports/ReportsList';
import { ReportDetail } from '../../components/reports/ReportDetail';
import { Loader2, Award } from 'lucide-react';
import { ConfirmationModal } from '../../components/dashboard/ConfirmationModal';

export const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    description: '',
    confirmText: '',
    cancelText: '',
    isDanger: false,
    isProcessing: false,
    onConfirm: null,
  });

  const fetchReports = useCallback(async () => {
    try {
      const data = await reportRepository.getReports();
      setReports(data);

      // Check if there is an active session report ID to auto-load
      const activeReportId = localStorage.getItem('INTERVIU_ACTIVE_REPORT_ID');
      if (activeReportId) {
        localStorage.removeItem('INTERVIU_ACTIVE_REPORT_ID');
        // Double-check if the report actually exists in list
        const exists = data.some((r) => r.id === activeReportId);
        if (exists) {
          setSelectedReportId(activeReportId);
        }
      }
    } catch (err) {
      console.error('Failed to load diagnostics reports:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
    return () => {
      // Revoke all Object URLs in memory when leaving the Reports dashboard to avoid leaks
      reportRepository.revokeActiveSessionBlobs();
    };
  }, [fetchReports]);

  const handleSelectReport = (id) => {
    setSelectedReportId(id);
  };

  const handleDeleteReport = (id) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Diagnostics Report?',
      description:
        'Are you sure you want to delete this report? This will permanently remove all stored speech performance data, feedback commentary, and transcripts for this session. This action cannot be undone.',
      confirmText: 'Delete Report',
      cancelText: 'Cancel',
      isDanger: true,
      isProcessing: false,
      onConfirm: async () => {
        setConfirmModal((prev) => ({ ...prev, isProcessing: true }));
        try {
          await reportRepository.deleteReport(id);
          setReports((prev) => prev.filter((r) => r.id !== id));
          if (selectedReportId === id) {
            setSelectedReportId(null);
          }
        } catch (err) {
          console.error('Failed to delete report:', err);
        } finally {
          setConfirmModal({ isOpen: false });
        }
      },
    });
  };

  const handleClearAll = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Clear Entire History?',
      description:
        'Are you sure you want to delete all diagnostic records? This will clear all stored technical mock sessions, and release active media resources. This action cannot be undone.',
      confirmText: 'Clear History',
      cancelText: 'Cancel',
      isDanger: true,
      isProcessing: false,
      onConfirm: async () => {
        setConfirmModal((prev) => ({ ...prev, isProcessing: true }));
        try {
          await reportRepository.clearReports();
          setReports([]);
          setSelectedReportId(null);
        } catch (err) {
          console.error('Failed to clear reports history:', err);
        } finally {
          setConfirmModal({ isOpen: false });
        }
      },
    });
  };

  const handleBackToList = () => {
    setSelectedReportId(null);
  };

  const activeReport = reports.find((r) => r.id === selectedReportId) || null;

  // Filter reports list based on active category tabs
  const filteredReports = reports.filter((r) => {
    if (categoryFilter === 'all') return true;
    return r.category === categoryFilter;
  });

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'software-engineering', name: 'Software Engineering' },
    { id: 'system-design', name: 'System Design' },
    { id: 'hr-behavioral', name: 'HR & Behavioral' },
    { id: 'core-cs', name: 'Core CS' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 min-h-[calc(100vh-10rem)] w-full max-w-7xl mx-auto flex flex-col gap-6">
      {/* Title Header */}
      {!activeReport && (
        <div className="flex flex-col gap-1 border-b border-white/[0.04] pb-6 select-none">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-brand-secondary" />
            Performance Diagnostics
          </h2>
          <p className="text-xs text-text-secondary">
            Review detailed analytical feedback, vocabulary diagnostics, and
            play back your recorded session responses.
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex-1 flex items-center justify-center min-h-[40vh] select-none text-text-secondary gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-brand-secondary" />
          <span className="text-xs font-semibold">
            Loading diagnostic reports...
          </span>
        </div>
      ) : activeReport ? (
        <ReportDetail report={activeReport} onBack={handleBackToList} />
      ) : (
        <div className="flex flex-col gap-6">
          {/* Category Filter Tabs */}
          {reports.length > 0 && (
            <div className="flex flex-wrap gap-2 select-none border-b border-white/[0.04] pb-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`py-1.5 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer outline-none
                    ${
                      categoryFilter === cat.id
                        ? 'bg-brand-secondary/10 border-brand-secondary/30 text-brand-secondary shadow-md'
                        : 'border-white/[0.04] bg-white/[0.01] text-text-secondary hover:text-white hover:border-white/[0.1]'
                    }
                  `}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          <ReportsList
            reports={filteredReports}
            onSelectReport={handleSelectReport}
            onDeleteReport={handleDeleteReport}
            onClearAll={handleClearAll}
          />
        </div>
      )}
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false })}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        description={confirmModal.description}
        confirmText={confirmModal.confirmText}
        cancelText={confirmModal.cancelText}
        isDanger={confirmModal.isDanger}
        isProcessing={confirmModal.isProcessing}
      />
    </div>
  );
};

export default Reports;
