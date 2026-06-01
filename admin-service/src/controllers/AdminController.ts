import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { insuranceRequestService } from '../services/InsuranceRequestService';
import { approveClaimSchema, rejectClaimSchema } from '../schemas/verification';

export class AdminController {
  async getStats(req: AuthenticatedRequest, res: Response) {
    try {
      const stats = await insuranceRequestService.getDashboardStats();
      return res.status(200).json(stats);
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to retrieve dashboard stats.',
        details: err.message
      });
    }
  }

  async getAnalytics(req: AuthenticatedRequest, res: Response) {
    try {
      const analytics = await insuranceRequestService.getDashboardAnalytics();
      return res.status(200).json(analytics);
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to retrieve dashboard analytics.',
        details: err.message
      });
    }
  }

  async getAllInsurances(req: AuthenticatedRequest, res: Response) {
    try {
      const page = parseInt(req.query.page as string || '1', 10);
      const limit = parseInt(req.query.limit as string || '10', 10);
      const status = req.query.status as string;
      const search = req.query.search as string;
      const sort = req.query.sort as string;

      const result = await insuranceRequestService.getAllRequests({
        page,
        limit,
        status,
        search,
        sort
      });

      return res.status(200).json({
        data: result.data,
        pagination: {
          page,
          limit,
          total: result.total,
          totalPages: Math.ceil(result.total / limit)
        }
      });
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to query insurance list.',
        details: err.message
      });
    }
  }

  async getInsuranceDetails(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      const claim = await insuranceRequestService.getRequestDetails(id);
      
      if (!claim) {
        return res.status(404).json({
          errorCode: 'NOT_FOUND',
          message: `Insurance request with ID '${id}' was not found.`
        });
      }

      return res.status(200).json(claim);
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to fetch claim details.',
        details: err.message
      });
    }
  }

  async approveInsurance(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      
      // Parse payload using Zod
      const parsed = approveClaimSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          errorCode: 'VALIDATION_ERROR',
          message: 'Invalid request body.',
          errors: parsed.error.format()
        });
      }

      const claim = await insuranceRequestService.approveRequest(id, parsed.data.remarks);
      if (!claim) {
        return res.status(404).json({
          errorCode: 'NOT_FOUND',
          message: `Insurance request with ID '${id}' was not found.`
        });
      }

      return res.status(200).json({
        message: 'Insurance request approved successfully.',
        data: claim
      });
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to approve insurance request.',
        details: err.message
      });
    }
  }

  async rejectInsurance(req: AuthenticatedRequest, res: Response) {
    try {
      const { id } = req.params;
      
      // Parse payload using Zod
      const parsed = rejectClaimSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          errorCode: 'VALIDATION_ERROR',
          message: 'Invalid request body.',
          errors: parsed.error.format()
        });
      }

      const claim = await insuranceRequestService.rejectRequest(id, parsed.data.remarks);
      if (!claim) {
        return res.status(404).json({
          errorCode: 'NOT_FOUND',
          message: `Insurance request with ID '${id}' was not found.`
        });
      }

      return res.status(200).json({
        message: 'Insurance request rejected successfully.',
        data: claim
      });
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to reject insurance request.',
        details: err.message
      });
    }
  }
}
export const adminController = new AdminController();
