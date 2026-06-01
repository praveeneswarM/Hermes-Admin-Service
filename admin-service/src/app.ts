import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { config } from './config';
import { adminController } from './controllers/AdminController';
import policyRoutes from './routes/policyRoutes';

const app: Express = express();

// Standard parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Whitelisted CORS setup to prevent cross-origin blocks
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', service: 'Hermes Admin Service' });
});

// Admin Action endpoints (unauthenticated focus on business logic)
app.get('/api/admin/dashboard/stats', (req, res) => adminController.getStats(req, res));
app.get('/api/admin/dashboard/analytics', (req, res) => adminController.getAnalytics(req, res));
app.get('/api/admin/insurances', (req, res) => adminController.getAllInsurances(req, res));
app.get('/api/admin/insurances/:id', (req, res) => adminController.getInsuranceDetails(req, res));
app.post('/api/admin/insurances/:id/approve', (req, res) => adminController.approveInsurance(req, res));
app.post('/api/admin/insurances/:id/reject', (req, res) => adminController.rejectInsurance(req, res));

// Policies Management APIs (Router integration)
app.use('/api/policies', policyRoutes);

// Serve local dummy PDFs for development/testing if connection connections are offline
app.get('/mock-documents/:container/:blobName', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'application/pdf');
  // Return simple text payload styled as a mock PDF layout to prevent browser load failures
  res.status(200).send('%PDF-1.4 ... Mock PDF File Preview for claims matching ...');
});

// Global central error handler middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled runtime error:', err);
  res.status(500).json({
    errorCode: 'UNHANDLED_EXCEPTION',
    message: 'An unexpected server error occurred.',
    details: config.nodeEnv === 'development' ? err.message : undefined
  });
});

export default app;
