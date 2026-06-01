import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const authenticateJWT = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  let token: string | null = null;

  // Extract from Bearer token
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } 
  // Fallback: Extract from cookie
  else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({
      errorCode: 'UNAUTHORIZED',
      message: 'Access denied. Missing authentication credentials.'
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as {
      id?: string;
      userId?: string;
      email: string;
      role: string;
    };

    const userPayload = {
      id: decoded.id || decoded.userId || '',
      email: decoded.email,
      role: decoded.role
    };

    req.user = userPayload;

    // Strict role check: Only ADMIN users are authorized to access Admin Service
    if (userPayload.role !== 'ADMIN') {
      return res.status(403).json({
        errorCode: 'FORBIDDEN',
        message: 'Access denied. Insufficient administrative privileges.'
      });
    }

    next();
  } catch (err) {
    return res.status(403).json({
      errorCode: 'INVALID_TOKEN',
      message: 'Authentication session expired or invalid.'
    });
  }
};
