class apiError extends Error {
  constructor(statusCode, message) {
    super(message);

    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message = "Bad request") {
    return new apiError(400, message);
  }

  static unauthorized(message = "Unauthorized") {
    return new apiError(401, message);
  }

  static conflict(message = "Conflict") {
    return new apiError(409, message);
  }

  static forbidden(message = "Forbidden") {
    return new apiError(412, message);
  }

  static notFound(message = "nofound") {
    return new apiError(412, message);
  }

  static internal(message = "internal") {
    return new apiError(500, message);
  }
}

export default apiError;
