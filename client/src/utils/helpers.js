/**
 * Format date utility helper
 * @param {Date|string} date
 * @returns {string}
 */
export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Capitalize first letter of a string
 * @param {string} string
 * @returns {string}
 */
export const capitalize = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};

/**
 * Format kebab-case string to Capital Case (e.g. "software-engineering" -> "Software Engineering")
 * @param {string} string
 * @returns {string}
 */
export const formatLabel = (string) => {
  if (!string) return '';
  return string
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Handle API error message extracting
 * @param {Object} error
 * @returns {string}
 */
export const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    'An unexpected error occurred.'
  );
};

/**
 * Format expected duration in seconds to a human-friendly format (e.g. 120 -> "2 min", 150 -> "2 min 30 sec")
 * @param {number} seconds
 * @returns {string}
 */
export const formatDuration = (seconds) => {
  if (typeof seconds !== 'number' || seconds <= 0) return '0 sec';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins > 0 && secs > 0) {
    return `${mins} min ${secs} sec`;
  }
  if (mins > 0) {
    return `${mins} min`;
  }
  return `${secs} sec`;
};

/**
 * Format raw seconds to MM:SS format (e.g. 75 -> "01:15", 5 -> "00:05")
 * @param {number} seconds
 * @returns {string}
 */
export const formatMMSS = (seconds) => {
  if (typeof seconds !== 'number' || seconds <= 0 || isNaN(seconds))
    return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const minsStr = mins < 10 ? `0${mins}` : mins;
  const secsStr = secs < 10 ? `0${secs}` : secs;
  return `${minsStr}:${secsStr}`;
};

/**
 * Detect the first supported video MIME type among standard fallbacks
 * @returns {string|null} The MIME type to use, or null for browser default
 */
export const getSupportedVideoMimeType = () => {
  if (typeof window === 'undefined' || !window.MediaRecorder) return null;
  const types = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    'video/mp4;codecs=h264',
    'video/mp4',
  ];
  for (const type of types) {
    if (window.MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return null;
};
