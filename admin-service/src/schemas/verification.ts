import { z } from 'zod';

export const approveClaimSchema = z.object({
  remarks: z.string().max(500, 'Remarks cannot exceed 500 characters.').optional()
});

export const rejectClaimSchema = z.object({
  remarks: z
    .string({ required_error: 'Rejection reason is required.' })
    .min(5, 'Rejection reason must be at least 5 characters long.')
    .max(500, 'Rejection reason cannot exceed 500 characters.')
});
