// loggerMiddleware.js
module.exports = function logger(req, res, next) {
  const start = Date.now();
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);

  // When the response finishes, log how long it took
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`→ ${res.statusCode} (${duration}ms)`);
  });

  next();
};