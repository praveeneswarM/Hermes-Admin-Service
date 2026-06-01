import { z } from 'zod';
import { PolicyStatus } from '../models/Policy';

export const createPolicySchema = z.object({
  policyNumber: z.string().min(3, 'Policy number must be at least 3 characters.').max(30),
  policyName: z.string().min(3, 'Policy name must be at least 3 characters.').max(100),
  policyType: z.string().min(2, 'Policy type is required.').max(50),
  coverageAmount: z.number().positive('Coverage amount must be a positive number.'),
  premiumAmount: z.number().positive('Premium amount must be a positive number.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  status: z.nativeEnum(PolicyStatus).optional()
});

export const updatePolicySchema = createPolicySchema.partial();
