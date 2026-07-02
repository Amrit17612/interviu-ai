/**
 * Custom Server Logger
 * Provides styled console logs for easier debugging during local runs
 */
export const logger = {
  info: (...args) => {
    console.log('\x1b[36m%s\x1b[0m', '[INFO]:', ...args);
  },
  success: (...args) => {
    console.log('\x1b[32m%s\x1b[0m', '[SUCCESS]:', ...args);
  },
  warn: (...args) => {
    console.warn('\x1b[33m%s\x1b[0m', '[WARN]:', ...args);
  },
  error: (...args) => {
    console.error('\x1b[31m%s\x1b[0m', '[ERROR]:', ...args);
  },
};
