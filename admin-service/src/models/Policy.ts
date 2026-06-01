import { Schema, model, Document, Model } from 'mongoose';

export enum PolicyStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface IPolicy extends Document {
  policyNumber: string;
  policyName: string;
  policyType: string;
  coverageAmount: number;
  premiumAmount: number;
  description: string;
  status: PolicyStatus;
  createdAt: Date;
  updatedAt: Date;
}

const PolicySchema = new Schema<IPolicy>(
  {
    policyNumber: { type: String, required: true, unique: true, index: true },
    policyName: { type: String, required: true },
    policyType: { type: String, required: true, index: true },
    coverageAmount: { type: Number, required: true },
    premiumAmount: { type: Number, required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(PolicyStatus),
      default: PolicyStatus.ACTIVE,
      index: true
    }
  },
  {
    timestamps: true
  }
);

// Full-text index for search
PolicySchema.index({
  policyNumber: 'text',
  policyName: 'text',
  description: 'text'
});

export const Policy: Model<IPolicy> = model<IPolicy>('Policy', PolicySchema);
