const levels = ["error", "warn", "info", "debug"];

function getCurrentLevel() {
  const env = process.env.LOG_LEVEL || (process.env.NODE_ENV === "production" ? "info" : "debug");
  const idx = levels.indexOf(env.toLowerCase());
  return idx >= 0 ? levels[idx] : "debug";
}

const activeLevelIndex = levels.indexOf(getCurrentLevel());

function formatMessage(level, message, meta) {
  const timestamp = new Date().toISOString();
  const base = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  if (meta === undefined || meta === null) return base;
  try {
    return `${base} ${typeof meta === "string" ? meta : JSON.stringify(meta)}`;
  } catch {
    return base;
  }
}

function logAt(level, message, meta) {
  const levelIndex = levels.indexOf(level);
  if (levelIndex > activeLevelIndex) return;
  const line = formatMessage(level, message, meta);
  // eslint-disable-next-line no-console
  (console[level] || console.log)(line);
}

export const logger = {
  error: (message, meta) => logAt("error", message, meta),
  warn: (message, meta) => logAt("warn", message, meta),
  info: (message, meta) => logAt("info", message, meta),
  debug: (message, meta) => logAt("debug", message, meta),
};

export default logger;


