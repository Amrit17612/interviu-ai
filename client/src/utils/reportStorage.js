const STORAGE_KEY = 'INTERVIU_REPORTS_V1';

// In-memory mapping to preserve active runtime Blobs and their Object URLs across route transitions
// Structure: reportId -> Map(questionId -> { blob, url, type })
const activeBlobsMap = new Map();

// Deterministic incrementing counter to minimize collision risk for fallback UUIDs
let localCounter = 0;

/**
 * Generates a stable unique ID without using Math.random()
 */
export const generateUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  const timestamp = Date.now();
  const perf =
    typeof performance !== 'undefined' && performance.now
      ? Math.floor(performance.now() * 1000)
      : 0;
  localCounter++;
  return `report-${timestamp}-${perf}-${localCounter}`;
};

/**
 * Safe JSON parser to intercept parsing exceptions
 */
const safeJSONParse = (raw, fallback) => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.warn(
      'Failed to parse reports JSON payload. Initiating fallback recovery.',
      err
    );
    return fallback;
  }
};

/**
 * Helper to wrap array into a versioned structure
 */
const saveVersionedReports = (reports) => {
  try {
    const payload = {
      version: 1,
      reports,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (writeErr) {
    // Graceful recovery for localStorage Quota Exceeded exception
    if (
      writeErr.name === 'QuotaExceededError' ||
      writeErr.code === 22 ||
      writeErr.code === 1014
    ) {
      console.error(
        'LocalStorage quota exceeded! Evicting oldest reports to reclaim space.'
      );
      if (reports.length > 1) {
        // Evict the oldest report (at the end of the array) and try saving again recursively
        return saveVersionedReports(reports.slice(0, reports.length - 1));
      }
    }
    console.error(
      'Critical failure writing reports to localStorage:',
      writeErr
    );
    return false;
  }
};

export const getReports = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = safeJSONParse(raw, null);
    if (!parsed) return [];

    let reportsArray = [];

    // Case 1: Legacy format (direct array)
    if (Array.isArray(parsed)) {
      reportsArray = parsed;
      saveVersionedReports(reportsArray); // Auto-migrate immediately
    }
    // Case 2: Versioned schema
    else if (parsed && parsed.version === 1 && Array.isArray(parsed.reports)) {
      reportsArray = parsed.reports;
    }
    // Case 3: Malformed or unverified schema
    else {
      console.warn(
        'Unsupported storage schema format. Re-initializing storage layout.'
      );
      if (parsed && Array.isArray(parsed.reports)) {
        reportsArray = parsed.reports;
      } else {
        reportsArray = [];
      }
      saveVersionedReports(reportsArray);
    }

    // Reconstruct Object URLs from active memory if available
    return reportsArray.map((report) => {
      const memoryBlobs = activeBlobsMap.get(report.id);

      const reconstructedQuestions = report.questions.map((q) => {
        if (!q.response) return q;

        // If we have the live Blob in memory, reuse the URL
        if (memoryBlobs && memoryBlobs.has(q.questionId)) {
          const cached = memoryBlobs.get(q.questionId);
          return {
            ...q,
            response: {
              ...q.response,
              url: cached.url,
            },
          };
        }

        // Otherwise, dynamic reference expired
        return {
          ...q,
          response: {
            ...q.response,
            url: '', // Empty indicates playback unavailable for reloaded sessions
          },
        };
      });

      return {
        ...report,
        questions: reconstructedQuestions,
      };
    });
  } catch (err) {
    console.error('Failed to retrieve reports from localStorage:', err);
    return [];
  }
};

export const saveReport = (report, blobMap = {}) => {
  try {
    // 1. Save Blobs and map Object URLs to the memory registry
    const reportBlobs = new Map();
    const cleanQuestions = report.questions.map((q) => {
      const blobInfo = blobMap[q.questionId];
      if (blobInfo && blobInfo.blob) {
        // Reuse existing URL if available, otherwise generate once
        const objectUrl = blobInfo.url || URL.createObjectURL(blobInfo.blob);
        reportBlobs.set(q.questionId, {
          blob: blobInfo.blob,
          url: objectUrl,
          type: q.response.type,
        });

        return {
          ...q,
          response: {
            ...q.response,
            url: objectUrl, // Bind URL for active session rendering
          },
        };
      }
      return q;
    });

    if (reportBlobs.size > 0) {
      activeBlobsMap.set(report.id, reportBlobs);
    }

    // 2. Persist metadata to versioned schema
    const cleanReport = {
      ...report,
      questions: cleanQuestions,
    };

    const currentReports = getReports();
    // Scrub dynamic URLs prior to local serialization
    const serializedReports = [cleanReport, ...currentReports].map((r) => {
      return {
        ...r,
        questions: r.questions.map((q) => {
          if (!q.response) return q;
          return {
            ...q,
            response: {
              ...q.response,
              url: '', // Object URLs are runtime-only resources
            },
          };
        }),
      };
    });

    saveVersionedReports(serializedReports);
    return cleanReport;
  } catch (err) {
    console.error('Failed to save report metadata:', err);
    return report;
  }
};

export const deleteReport = (id) => {
  try {
    // 1. Clean up active Blobs from memory to prevent leaks
    const reportBlobs = activeBlobsMap.get(id);
    if (reportBlobs) {
      reportBlobs.forEach((item) => {
        if (item.url) {
          try {
            URL.revokeObjectURL(item.url);
          } catch (revokeErr) {
            console.warn(
              'Failed to revoke Object URL during report deletion:',
              revokeErr
            );
          }
        }
      });
      activeBlobsMap.delete(id);
    }

    // 2. Remove report metadata from local storage
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = safeJSONParse(raw, null);
    if (!parsed || !Array.isArray(parsed.reports)) return;

    const filtered = parsed.reports.filter((r) => r.id !== id);
    saveVersionedReports(filtered);
  } catch (err) {
    console.error('Failed to delete report:', err);
  }
};

export const clearReports = () => {
  try {
    // 1. Revoke all active Blobs in memory
    activeBlobsMap.forEach((reportBlobs) => {
      reportBlobs.forEach((item) => {
        if (item.url) {
          try {
            URL.revokeObjectURL(item.url);
          } catch (revokeErr) {
            console.warn(
              'Failed to revoke Object URL during reports clear:',
              revokeErr
            );
          }
        }
      });
    });
    activeBlobsMap.clear();

    // 2. Clear key
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear reports from localStorage:', err);
  }
};

/**
 * Revokes all current active blobs when leaving the Reports dashboard to prevent leaks
 */
export const revokeActiveSessionBlobs = () => {
  try {
    activeBlobsMap.forEach((reportBlobs) => {
      reportBlobs.forEach((item) => {
        if (item.url) {
          try {
            URL.revokeObjectURL(item.url);
          } catch (revokeErr) {
            console.warn('Failed to revoke active Object URL:', revokeErr);
          }
        }
      });
    });
    activeBlobsMap.clear();
  } catch (err) {
    console.error('Failed to revoke active session blobs:', err);
  }
};
