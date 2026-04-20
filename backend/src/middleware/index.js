/**
 * Request logger middleware
 */
function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    const status   = res.statusCode;
    const color    = status >= 500 ? '\x1b[31m' : status >= 400 ? '\x1b[33m' : '\x1b[32m';
    console.log(
      `${color}[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${status} (${duration}ms)\x1b[0m`
    );
  });
  next();
}

/**
 * Global error handler middleware
 */
function errorHandler(err, req, res, _next) {
  console.error('\x1b[31m[ERROR]\x1b[0m', err.message);
  res.status(500).json({
    status:  'ERROR',
    message: 'Terjadi kesalahan pada server.',
    detail:  process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
}

module.exports = { requestLogger, errorHandler };
