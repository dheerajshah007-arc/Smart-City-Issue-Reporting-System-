import { verifyToken } from '../utils/jwtToken.js';
import AppError from '../utils/ApiError.js';

/* Authentication middleware Verifies JWT token and attaches user to request*/
export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(
        new AppError('Authentication token missing or invalid', 401)
      );
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = verifyToken(token);

    // Attach decoded user info to request
    req.user = decoded;

    next();
  // eslint-disable-next-line no-unused-vars
  } catch (error) {
    next(
      new AppError('Invalid or expired token', 401)
    );
  }
};


