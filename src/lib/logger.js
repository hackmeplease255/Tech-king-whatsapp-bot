function write(level, ...args) {
  const stamp = new Date().toISOString();
  console.log(`[${stamp}] [${level.toUpperCase()}]`, ...args);
}

module.exports = {
  info: (...args) => write('info', ...args),
  warn: (...args) => write('warn', ...args),
  error: (...args) => write('error', ...args)
};
