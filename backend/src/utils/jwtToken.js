import jwt from 'jsonwebtoken';

/**
 * Generate JWT token
 * @param {Object} payload - user data (id, role, email)
 * @returns {String} JWT toekn 
 * */
export const generateToken = (payload) => {
  return jwt.sign(
    payload,
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1h'
    }
  );
};

/**
 * Verify JWT token
 * @param {String} token
 * @returns {Object} decoded payload
 */
export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
