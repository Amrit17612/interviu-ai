import jwt from 'jsonwebtoken';

/**
 * JWT Verification Middleware
 * Validates 'Authorization: Bearer <token>' headers
 */
export const protect = async (req, res, next) => {
  let token;

  // 1. Check for token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const secret = process.env.JWT_SECRET;
      if (!secret) {
        return res.status(500).json({
          status: 'ERROR',
          message:
            'Server security configuration error (JWT_SECRET is missing).',
        });
      }

      // 2. Verify token
      const decoded = jwt.verify(token, secret);

      // 3. Attach user payload to request
      req.user = decoded;

      next();
    } catch (error) {
      console.error('[AUTH ERROR]: Token verification failed:', error.message);
      return res.status(401).json({
        status: 'FAIL',
        message: 'Not authorized, token validation failed.',
      });
    }
  }

  // 4. Return 401 if token is absent
  if (!token) {
    return res.status(401).json({
      status: 'FAIL',
      message: 'Not authorized, no authorization token provided.',
    });
  }
};
