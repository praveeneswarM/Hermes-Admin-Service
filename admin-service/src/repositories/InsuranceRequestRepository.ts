import { InsuranceRequest, IInsuranceRequest, InsuranceStatus } from '../models/InsuranceRequest';
import { FilterQuery } from 'mongoose';

export class InsuranceRequestRepository {
  async findById(id: string): Promise<IInsuranceRequest | null> {
    return InsuranceRequest.findById(id);
  }

  async findAll(options: {
    page: number;
    limit: number;
    status?: string;
    search?: string;
    sort?: string;
  }): Promise<{ data: IInsuranceRequest[]; total: number }> {
    const query: FilterQuery<IInsuranceRequest> = {};

    // Apply status filter
    if (options.status && Object.values(InsuranceStatus).includes(options.status as InsuranceStatus)) {
      query.status = options.status as InsuranceStatus;
    }

    // Apply global text search
    if (options.search) {
      query.$text = { $search: options.search };
    }

    const skip = (options.page - 1) * options.limit;

    // Apply sorting
    let sortQuery: Record<string, 1 | -1> = { createdAt: -1 };
    if (options.sort) {
      const parts = options.sort.split(':');
      const field = parts[0];
      const order = parts[1] === 'asc' ? 1 : -1;
      sortQuery = { [field]: order };
    }

    // Direct projections to skip blobName/containerName inside list views to optimize payloads
    const [data, total] = await Promise.all([
      InsuranceRequest.find(query)
        .select('-adminRemarks -rejectionReason')
        .sort(sortQuery)
        .skip(skip)
        .limit(options.limit),
      InsuranceRequest.countDocuments(query)
    ]);

    return { data, total };
  }

  async update(id: string, updateData: Partial<IInsuranceRequest>): Promise<IInsuranceRequest | null> {
    return InsuranceRequest.findByIdAndUpdate(id, { $set: updateData }, { new: true });
  }

  async getStats(): Promise<{ total: number; pending: number; approved: number; rejected: number }> {
    const stats = await InsuranceRequest.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const result = { total: 0, pending: 0, approved: 0, rejected: 0 };
    for (const stat of stats) {
      const count = stat.count;
      result.total += count;
      if (stat._id === InsuranceStatus.PENDING) result.pending = count;
      if (stat._id === InsuranceStatus.APPROVED) result.approved = count;
      if (stat._id === InsuranceStatus.REJECTED) result.rejected = count;
    }
    return result;
  }

  async getAnalytics(): Promise<any[]> {
    // Aggregates monthly totals and claims counts for standard visual chart renders
    return InsuranceRequest.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          total: { $sum: 1 },
          approved: {
            $sum: { $cond: [{ $eq: ['$status', InsuranceStatus.APPROVED] }, 1, 0] }
          },
          rejected: {
            $sum: { $cond: [{ $eq: ['$status', InsuranceStatus.REJECTED] }, 1, 0] }
          }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          _id: 0,
          year: '$_id.year',
          month: '$_id.month',
          total: 1,
          approved: 1,
          rejected: 1
        }
      }
    ]);
  }
}
