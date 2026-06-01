import { policyRepository, PolicyRepository } from '../repositories/PolicyRepository';
import { IPolicy } from '../models/Policy';

export class PolicyService {
  private repository: PolicyRepository;

  constructor() {
    this.repository = policyRepository;
  }

  async getPolicyById(id: string): Promise<IPolicy | null> {
    return this.repository.findById(id);
  }

  async getPolicyByNumber(policyNumber: string): Promise<IPolicy | null> {
    return this.repository.findByPolicyNumber(policyNumber);
  }

  async getAvailablePolicies(): Promise<any[]> {
    const activePolicies = await this.repository.findActive();
    return activePolicies.map((p) => ({
      _id: p._id,
      policyNumber: p.policyNumber,
      policyName: p.policyName,
      policyType: p.policyType,
      coverageAmount: p.coverageAmount,
      premiumAmount: p.premiumAmount,
      description: p.description
    }));
  }

  async getAllPolicies(options: {
    page: number;
    limit: number;
    status?: string;
    search?: string;
    sort?: string;
  }) {
    return this.repository.findAll(options);
  }

  async createPolicy(policyData: Partial<IPolicy>): Promise<IPolicy> {
    const existing = await this.repository.findByPolicyNumber(policyData.policyNumber!);
    if (existing) {
      throw new Error(`Policy number '${policyData.policyNumber}' already exists.`);
    }
    return this.repository.create(policyData);
  }

  async updatePolicy(id: string, updateData: Partial<IPolicy>): Promise<IPolicy | null> {
    const existing = await this.repository.findById(id);
    if (!existing) {
      return null;
    }

    if (updateData.policyNumber && updateData.policyNumber !== existing.policyNumber) {
      const match = await this.repository.findByPolicyNumber(updateData.policyNumber);
      if (match) {
        throw new Error(`Policy number '${updateData.policyNumber}' already exists.`);
      }
    }

    return this.repository.update(id, updateData);
  }

  async deletePolicy(id: string): Promise<IPolicy | null> {
    return this.repository.delete(id);
  }
}

export const policyService = new PolicyService();
