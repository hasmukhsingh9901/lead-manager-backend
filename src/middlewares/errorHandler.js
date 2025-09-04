// Centralized error handler for the app
// Normalizes common error shapes and hides internals in production

const isProduction = process.env.NODE_ENV === "production";

function buildErrorResponse(error) {
  // Default shape
  const statusCode = Number(error.status || error.statusCode || 500);
  const code = error.code || (statusCode === 500 ? "INTERNAL_ERROR" : "ERROR");
  const message = error.message || "Something went wrong";

  const payload = { success: false, code, message };

  // ValidationError (Mongoose)
  if (error.name === "ValidationError") {
    payload.code = "VALIDATION_ERROR";
    payload.details = Object.values(error.errors || {}).map((e) => e.message);
    return { statusCode: 400, body: payload };
  }

  // CastError (Mongoose invalid ObjectId)
  if (error.name === "CastError") {
    return {
      statusCode: 400,
      body: { success: false, code: "BAD_REQUEST", message: `Invalid ${error.path}` },
    };
  }

  // SyntaxError from JSON parse
  if (error instanceof SyntaxError && "body" in error) {
    return {
      statusCode: 400,
      body: { success: false, code: "INVALID_JSON", message: "Request body must be valid JSON" },
    };
  }

  // Duplicate key error (Mongo)
  if (error.code === 11000) {
    return {
      statusCode: 409,
      body: { success: false, code: "DUPLICATE", message: "Duplicate value", details: error.keyValue },
    };
  }

  // Fall back
  if (!isProduction) {
    payload.stack = error.stack;
  }
  return { statusCode, body: payload };
}

export function notFoundHandler(req, res) {
  res.status(404).json({ success: false, code: "NOT_FOUND", message: "Route not found", path: req.originalUrl });
}

export default function errorHandler(err, _req, res, _next) {
  const { statusCode, body } = buildErrorResponse(err);
  res.status(statusCode).json(body);
}


