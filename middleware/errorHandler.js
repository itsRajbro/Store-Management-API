// ─────────────────────────────────────────────────────────────
// Global Error Handling Middleware
// Registered AFTER all routes in server.js
// Catches any error passed via next(error)
// ─────────────────────────────────────────────────────────────

const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error:", err.stack || err.message);

  // Default to 500 if no status code set
  const statusCode = res.statusCode && res.statusCode !== 200
    ? res.statusCode
    : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    // Only show stack trace in development
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = errorHandler;
