import { Schema, model, Document, Model } from 'mongoose';

export enum InsuranceStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface IInsuranceRequest extends Document {
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  policyNumber: string;
  policyType: string;
  coverageAmount: number;
  premiumAmount: number;
  blobName: string;
  containerName: string;
  status: InsuranceStatus;
  adminRemarks?: string;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InsuranceRequestSchema = new Schema<IInsuranceRequest>(
  {
    customerId: { type: String, required: true, index: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerAddress: { type: String, required: true },
    policyNumber: { type: String, required: true, unique: true, index: true },
    policyType: { type: String, required: true },
    coverageAmount: { type: Number, required: true },
    premiumAmount: { type: Number, required: true },
    blobName: { type: String, required: true },
    containerName: { type: String, required: true },
    status: {
      type: String,
      enum: Object.values(InsuranceStatus),
      default: InsuranceStatus.PENDING,
      index: true
    },
    adminRemarks: { type: String },
    rejectionReason: { type: String }
  },
  {
    timestamps: true
  }
);

// Compound text index for powerful fuzzy global search on name, email, policy
InsuranceRequestSchema.index({
  customerName: 'text',
  customerEmail: 'text',
  policyNumber: 'text'
});

// Single index on status and creation date to accelerate default sorted listings
InsuranceRequestSchema.index({ status: 1, createdAt: -1 });

export const InsuranceRequest: Model<IInsuranceRequest> = model<IInsuranceRequest>(
  'InsuranceRequest',
  InsuranceRequestSchema
);
