import * as reportStorage from './reportStorage';

/**
 * Repository layer facade abstracts local storage calls.
 * Ensures UI is completely independent of where and how reports are stored.
 */
export const getReports = async () => {
  return reportStorage.getReports();
};

export const saveReport = async (report, blobMap = {}) => {
  return reportStorage.saveReport(report, blobMap);
};

export const deleteReport = async (id) => {
  return reportStorage.deleteReport(id);
};

export const clearReports = async () => {
  return reportStorage.clearReports();
};

export const revokeActiveSessionBlobs = async () => {
  return reportStorage.revokeActiveSessionBlobs();
};

export const generateUUID = () => {
  return reportStorage.generateUUID();
};
