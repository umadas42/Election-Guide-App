/**
 * Cloud Logger Utility (Non-Firebase)
 * Sends logs to the backend proxy which forwards them to Google Cloud Logging.
 */
const cloudLogger = {
  /**
   * Send a log entry to the cloud
   * @param {string} message - The main log message
   * @param {string} level - Log level (INFO, WARNING, ERROR, DEBUG)
   * @param {object} metadata - Additional data to include
   */
  log: async (message, level = 'INFO', metadata = {}) => {
    // Also log to local console for development
    const consoleMethod = level.toLowerCase() === 'error' ? 'error' : 'log';
    console[consoleMethod](`[Cloud ${level}] ${message}`, metadata);

    try {
      // In development (vite), this might fail if the server.js isn't running.
      // But in production (Cloud Run), it will work perfectly.
      await fetch('/api/log', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          level: level.toUpperCase(),
          message,
          metadata: {
            ...metadata,
            url: window.location.href,
            userAgent: navigator.userAgent
          },
        }),
      });
    } catch (err) {
      // Fail silently to avoid breaking the UI if logging fails
      console.warn('Cloud logging failed (backend might not be reachable):', err);
    }
  },

  info: (msg, meta) => cloudLogger.log(msg, 'INFO', meta),
  warn: (msg, meta) => cloudLogger.log(msg, 'WARNING', meta),
  error: (msg, meta) => cloudLogger.log(msg, 'ERROR', meta),
};

export default cloudLogger;
