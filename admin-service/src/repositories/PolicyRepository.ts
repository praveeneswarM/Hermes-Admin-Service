import { Policy, IPolicy, PolicyStatus } from '../models/Policy';
import { FilterQuery } from 'mongoose';

export class PolicyRepository {
  async findById(id: string): Promise<IPolicy | null> {
    return Policy.findById(id);
  }

  async findByPolicyNumber(policyNumber: string): Promise<IPolicy | null> {
    return Policy.findOne({ policyNumber });
  }

  async findActive(): Promise<IPolicy[]> {
    return Policy.find({ status: PolicyStatus.ACTIVE });
  }

  async findAll(options: {
    page: number;
    limit: number;
    status?: string;
    search?: string;
    sort?: string;
  }): Promise<{ data: IPolicy[]; total: number }> {
    const query: FilterQuery<IPolicy> = {};

    // Apply status filter
    if (options.status && Object.values(PolicyStatus).includes(options.status as PolicyStatus)) {
      query.status = options.status as PolicyStatus;
    }

    // Apply text search
    if (options.search) {
      query.$text = { $search: options.search };
    }

    const skip = (options.page - 1) * options.limit;

    // Apply sorting
    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 };
    if (options.sort) {
      let field = options.sort;
      let order: 1 | -1 = 1;
      if (options.sort.startsWith('-')) {
        field = options.sort.substring(1);
        order = -1;
      }
      sortQuery = { [field]: order };
    }

    const [data, total] = await Promise.all([
      Policy.find(query)
        .sort(sortQuery)
        .skip(skip)
        .limit(options.limit),
      Policy.countDocuments(query)
    ]);

    return { data, total };
  }

  async create(policyData: Partial<IPolicy>): Promise<IPolicy> {
    const policy = new Policy(policyData);
    return policy.save();
  }

  async update(id: string, updateData: Partial<IPolicy>): Promise<IPolicy | null> {
    return Policy.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
  }

  async delete(id: string): Promise<IPolicy | null> {
    return Policy.findByIdAndDelete(id);
  }
}

export const policyRepository = new PolicyRepository();
