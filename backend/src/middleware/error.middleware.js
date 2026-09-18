
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res,next) => {
  // Default values
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  /* Prisma errors */
  if (err.code === 'P2002') {
    statusCode = 409;
    message = 'Duplicate field value';
  }

  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record not found';
  }

  /* JWT errors */
  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
  }

  /* Validation errors (Joi) */
  if (err.isJoi) {
    statusCode = 400;
    message = err.details[0].message;
  }

  res.status(statusCode).json({
    status: 'error',
    message
  });
};
