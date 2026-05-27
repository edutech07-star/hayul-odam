type LogLevel = "info" | "warn" | "error" | "debug";

const logger = {
  info: (msg: string, ...args: unknown[]) => log("info", msg, ...args),
  warn: (msg: string, ...args: unknown[]) => log("warn", msg, ...args),
  error: (msg: string, ...args: unknown[]) => log("error", msg, ...args),
  debug: (msg: string, ...args: unknown[]) => log("debug", msg, ...args),
};

function log(level: LogLevel, msg: string, ...args: unknown[]) {
  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
  if (level === "error") {
    // eslint-disable-next-line no-console
    console.error(prefix, msg, ...args);
  } else if (level === "warn") {
    // eslint-disable-next-line no-console
    console.warn(prefix, msg, ...args);
  } else {
    // eslint-disable-next-line no-console
    console.log(prefix, msg, ...args);
  }
}

export default logger;
