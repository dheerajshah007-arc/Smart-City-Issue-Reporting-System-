import AppError from '../utils/ApiError.js';

/**
 * Role-based authorization middleware
 * @param {Array} allowedRoles - roles allowed to access the route
 */
export const roleMiddleware = (allowedRoles = []) => {
  return (req, res, next) => {
    // auth.middleware.js must run before this
    if (!req.user || !req.user.role) {
      return next(
        new AppError('User role not found. Access denied.', 403)
      );
    }

    // Check if user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError('You are not authorized to access this resource', 403)
      );
    }

    next();
  };
};



