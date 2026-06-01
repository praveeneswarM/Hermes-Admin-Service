import { InsuranceRequestRepository } from '../repositories/InsuranceRequestRepository';
import { azureStorageService } from './AzureStorageService';
import { IInsuranceRequest, InsuranceStatus } from '../models/InsuranceRequest';
import { authServiceClient } from './AuthServiceClient';

export class InsuranceRequestService {
  private repository: InsuranceRequestRepository;

  constructor() {
    this.repository = new InsuranceRequestRepository();
  }

  async getDashboardStats() {
    return this.repository.getStats();
  }

  async getDashboardAnalytics() {
    return this.repository.getAnalytics();
  }

  async getAllRequests(options: {
    page: number;
    limit: number;
    status?: string;
    search?: string;
    sort?: string;
  }) {
    return this.repository.findAll(options);
  }

  async getRequestDetails(id: string): Promise<any | null> {
    const claim = await this.repository.findById(id);
    if (!claim) return null;

    // Fetch customer details dynamically from external Auth Service
    const externalUser = await authServiceClient.getUserById(claim.customerId);

    // Generate a secure Shared Access Signature (SAS) URL for document review
    const signedPdfUrl = await azureStorageService.generateReadSasUrl(
      claim.containerName,
      claim.blobName
    );

    // Map object to payload DTO, merging user details from Auth Service
    return {
      _id: claim._id,
      customerId: claim.customerId,
      customerName: externalUser?.name || claim.customerName,
      customerEmail: externalUser?.email || claim.customerEmail,
      customerAddress: externalUser?.address || claim.customerAddress,
      policyNumber: claim.policyNumber,
      policyType: claim.policyType,
      coverageAmount: claim.coverageAmount,
      premiumAmount: claim.premiumAmount,
      pdfUrl: signedPdfUrl,
      status: claim.status,
      adminRemarks: claim.adminRemarks,
      rejectionReason: claim.rejectionReason,
      createdAt: claim.createdAt,
      updatedAt: claim.updatedAt
    };
  }

  async approveRequest(id: string, remarks?: string): Promise<IInsuranceRequest | null> {
    return this.repository.update(id, {
      status: InsuranceStatus.APPROVED,
      adminRemarks: remarks || 'Approved by system administrator.',
      rejectionReason: undefined
    });
  }

  async rejectRequest(id: string, reason: string): Promise<IInsuranceRequest | null> {
    return this.repository.update(id, {
      status: InsuranceStatus.REJECTED,
      rejectionReason: reason,
      adminRemarks: undefined
    });
  }
}
export const insuranceRequestService = new InsuranceRequestService();
