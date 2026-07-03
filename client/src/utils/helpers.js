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
