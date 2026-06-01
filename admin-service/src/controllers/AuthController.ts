import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';

export class AuthController {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      // Real-world dummy login check
      // Allows simple verification tests using standard administrator email credentials
      if (!email || !password) {
        return res.status(400).json({
          errorCode: 'BAD_REQUEST',
          message: 'Email and password are required parameters.'
        });
      }

      if (email === 'admin@hermes.com' && password === 'admin123') {
        const token = jwt.sign(
          {
            userId: 'ADMIN-USR-001',
            email: 'admin@hermes.com',
            role: 'ADMIN'
          },
          config.jwtSecret,
          { expiresIn: '8h' }
        );

        // Also append HTTP-Only Secure cookie for convenience
        res.cookie('token', token, {
          httpOnly: true,
          secure: config.nodeEnv === 'production',
          sameSite: 'strict',
          maxAge: 8 * 60 * 60 * 1000 // 8 hours
        });

        return res.status(200).json({
          token,
          user: {
            id: 'ADMIN-USR-001',
            email: 'admin@hermes.com',
            role: 'ADMIN'
          }
        });
      }

      return res.status(401).json({
        errorCode: 'INVALID_CREDENTIALS',
        message: 'Invalid administrative credentials.'
      });
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Authentication failed.',
        details: err.message
      });
    }
  }
}
export const authController = new AuthController();
