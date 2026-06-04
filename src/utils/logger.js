/**
 * Logger utility for structured logging
 * Implements professional logging practices for debugging and monitoring
 */

const LOG_LEVELS = {
  ERROR: "ERROR",
  WARN: "WARN",
  INFO: "INFO",
  DEBUG: "DEBUG",
};

class Logger {
  constructor(namespace) {
    this.namespace = namespace;
  }

  formatMessage(level, message, data = null) {
    const timestamp = new Date().toISOString();
    const prefix = `[${timestamp}] [${this.namespace}] [${level}]`;
    return { prefix, message, data };
  }

  log(level, message, data = null) {
    const {
      prefix,
      message: msg,
      data: d,
    } = this.formatMessage(level, message, data);
    const console_method =
      level === LOG_LEVELS.ERROR
        ? "error"
        : level === LOG_LEVELS.WARN
          ? "warn"
          : "log";

    if (d) {
      console[console_method](`${prefix} ${msg}`, d);
    } else {
      console[console_method](`${prefix} ${msg}`);
    }
  }

  error(message, error = null) {
    this.log(LOG_LEVELS.ERROR, message, error);
  }

  warn(message, data = null) {
    this.log(LOG_LEVELS.WARN, message, data);
  }

  info(message, data = null) {
    this.log(LOG_LEVELS.INFO, message, data);
  }

  debug(message, data = null) {
    if (process.env.NODE_ENV === "development") {
      this.log(LOG_LEVELS.DEBUG, message, data);
    }
  }
}

export const createLogger = (namespace) => new Logger(namespace);
