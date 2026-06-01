import { Request, Response } from 'express';
import { policyService } from '../services/PolicyService';
import { createPolicySchema, updatePolicySchema } from '../schemas/policy';

export class PolicyController {
  async getAllPolicies(req: Request, res: Response) {
    try {
      const page = parseInt(req.query.page as string || '1', 10);
      const limit = parseInt(req.query.limit as string || '10', 10);
      const status = req.query.status as string;
      const search = req.query.search as string;
      const sort = req.query.sort as string;

      const result = await policyService.getAllPolicies({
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
        message: 'Failed to query policies list.',
        details: err.message
      });
    }
  }

    async getAvailablePolicies(req: Request, res: Response) {
    try {
      const policies = await policyService.getAvailablePolicies();

      return res.status(200).json({
        success: true,
        data: policies
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getPolicyById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const policy = await policyService.getPolicyById(id);

      if (!policy) {
        return res.status(404).json({
          errorCode: 'NOT_FOUND',
          message: `Policy with ID '${id}' was not found.`
        });
      }

      return res.status(200).json(policy);
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to retrieve policy details.',
        details: err.message
      });
    }
  }

  async createPolicy(req: Request, res: Response) {
    try {
      const parsed = createPolicySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          errorCode: 'VALIDATION_ERROR',
          message: 'Invalid request body.',
          errors: parsed.error.format()
        });
      }

      const policy = await policyService.createPolicy(parsed.data);
      return res.status(201).json({
        message: 'Policy created successfully.',
        data: policy
      });
    } catch (err: any) {
      const isConflict = err.message.includes('already exists');
      return res.status(isConflict ? 409 : 500).json({
        errorCode: isConflict ? 'CONFLICT_ERROR' : 'INTERNAL_ERROR',
        message: err.message || 'Failed to create policy.'
      });
    }
  }

  async updatePolicy(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const parsed = updatePolicySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          errorCode: 'VALIDATION_ERROR',
          message: 'Invalid request body.',
          errors: parsed.error.format()
        });
      }

      const policy = await policyService.updatePolicy(id, parsed.data);
      if (!policy) {
        return res.status(404).json({
          errorCode: 'NOT_FOUND',
          message: `Policy with ID '${id}' was not found.`
        });
      }

      return res.status(200).json({
        message: 'Policy updated successfully.',
        data: policy
      });
    } catch (err: any) {
      const isConflict = err.message.includes('already exists');
      return res.status(isConflict ? 409 : 500).json({
        errorCode: isConflict ? 'CONFLICT_ERROR' : 'INTERNAL_ERROR',
        message: err.message || 'Failed to update policy.'
      });
    }
  }

  async deletePolicy(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const policy = await policyService.deletePolicy(id);

      if (!policy) {
        return res.status(404).json({
          errorCode: 'NOT_FOUND',
          message: `Policy with ID '${id}' was not found.`
        });
      }

      return res.status(200).json({
        message: 'Policy deleted successfully.',
        data: policy
      });
    } catch (err: any) {
      return res.status(500).json({
        errorCode: 'INTERNAL_ERROR',
        message: 'Failed to delete policy.',
        details: err.message
      });
    }
  }
}



export const policyController = new PolicyController();
