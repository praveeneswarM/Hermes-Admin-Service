import request from 'supertest';
import app from './app';
import { InsuranceRequest } from './models/InsuranceRequest';
import { Policy } from './models/Policy';

// Mock mongoose collections
jest.mock('./models/InsuranceRequest');
jest.mock('./models/Policy');
jest.mock('mongoose', () => {
  const actualMongoose = jest.requireActual('mongoose');
  return {
    ...actualMongoose,
    connect: jest.fn().mockResolvedValue(true)
  };
});

describe('Hermes Admin Service API Suite (No Auth)', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/health', () => {
    it('should return UP status without authentication', async () => {
      const res = await request(app).get('/api/health');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ status: 'UP', service: 'Hermes Admin Service' });
    });
  });

  describe('GET /api/admin/dashboard/stats', () => {
    it('should calculate request aggregates correctly', async () => {
      (InsuranceRequest.aggregate as jest.Mock).mockResolvedValue([
        { _id: 'PENDING', count: 5 },
        { _id: 'APPROVED', count: 10 }
      ]);

      const res = await request(app).get('/api/admin/dashboard/stats');
      expect(res.status).toBe(200);
      expect(res.body.total).toBe(15);
      expect(res.body.pending).toBe(5);
      expect(res.body.approved).toBe(10);
    });
  });

  describe('POST /api/admin/insurances/:id/approve', () => {
    it('should successfully update status to APPROVED', async () => {
      const mockClaimId = '60c72b2f9b1d8a001f8e1234';
      const mockUpdatedClaim = {
        _id: mockClaimId,
        status: 'APPROVED',
        adminRemarks: 'Verified.'
      };

      (InsuranceRequest.findByIdAndUpdate as jest.Mock).mockResolvedValue(mockUpdatedClaim);

      const res = await request(app)
        .post(`/api/admin/insurances/${mockClaimId}/approve`)
        .send({ remarks: 'Verified.' });

      expect(res.status).toBe(200);
      expect(res.body.message).toContain('approved successfully');
      expect(res.body.data.status).toBe('APPROVED');
    });
  });

  describe('POST /api/admin/insurances/:id/reject', () => {
    it('should fail validation when reason is missing', async () => {
      const res = await request(app)
        .post('/api/admin/insurances/123/reject')
        .send({ remarks: '' });

      expect(res.status).toBe(400);
      expect(res.body.errorCode).toBe('VALIDATION_ERROR');
    });

    it('should successfully update status to REJECTED', async () => {
      const mockClaimId = '60c72b2f9b1d8a001f8e1234';
      const mockUpdatedClaim = {
        _id: mockClaimId,
        status: 'REJECTED',
        rejectionReason: 'Invalid ID.'
      };

      (InsuranceRequest.findByIdAndUpdate as jest.Mock).mockResolvedValue(mockUpdatedClaim);

      const res = await request(app)
        .post(`/api/admin/insurances/${mockClaimId}/reject`)
        .send({ remarks: 'Invalid ID.' });

      expect(res.status).toBe(200);
      expect(res.body.message).toContain('rejected successfully');
      expect(res.body.data.status).toBe('REJECTED');
    });
  });

  describe('Policies Management APIs Suite', () => {
    describe('POST /api/policies', () => {
      it('should fail validation if policyNumber is too short', async () => {
        const res = await request(app)
          .post('/api/policies')
          .send({
            policyNumber: '1',
            policyName: 'Premium Life Plan',
            policyType: 'Life',
            coverageAmount: 100000,
            premiumAmount: 150,
            description: 'Short desc'
          });

        expect(res.status).toBe(400);
        expect(res.body.errorCode).toBe('VALIDATION_ERROR');
      });

      it('should create policy if details are valid', async () => {
        const mockPolicy = {
          policyNumber: 'POL-999',
          policyName: 'Standard Home Plan',
          policyType: 'Home',
          coverageAmount: 250000,
          premiumAmount: 85,
          description: 'A comprehensive home policy detail cover.',
          status: 'ACTIVE'
        };

        // Mock uniqueness query finding nothing
        (Policy.findOne as jest.Mock).mockResolvedValue(null);
        // Mock Mongoose save
        Policy.prototype.save = jest.fn().mockResolvedValue(mockPolicy);

        const res = await request(app)
          .post('/api/policies')
          .send(mockPolicy);

        expect(res.status).toBe(201);
        expect(res.body.message).toContain('created successfully');
        expect(res.body.data.policyNumber).toBe('POL-999');
      });
    });

    describe('GET /api/policies', () => {
      it('should return list of policies', async () => {
        const mockPoliciesList = [
          { policyNumber: 'POL-1', policyName: 'Policy A' },
          { policyNumber: 'POL-2', policyName: 'Policy B' }
        ];

        (Policy.find as jest.Mock).mockReturnValue({
          sort: jest.fn().mockReturnValue({
            skip: jest.fn().mockReturnValue({
              limit: jest.fn().mockResolvedValue(mockPoliciesList)
            })
          })
        });
        (Policy.countDocuments as jest.Mock).mockResolvedValue(2);

        const res = await request(app).get('/api/policies');
        expect(res.status).toBe(200);
        expect(res.body.data).toHaveLength(2);
        expect(res.body.pagination.total).toBe(2);
      });
    });

    describe('GET /api/policies/public', () => {
      it('should return 200 and only ACTIVE policies mapped to correct schema fields', async () => {
        const mockActivePolicies = [
          {
            _id: '60c72b2f9b1d8a001f8e0001',
            policyNumber: 'POL-ACTIVE-1',
            policyName: 'Active Plan A',
            policyType: 'Life',
            coverageAmount: 200000,
            premiumAmount: 150,
            description: 'Life insurance protection package',
            status: 'ACTIVE',
            createdAt: new Date(),
            updatedAt: new Date(),
            __v: 0
          }
        ];

        (Policy.find as jest.Mock).mockResolvedValue(mockActivePolicies);

        const res = await request(app).get('/api/policies/public');
        
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toHaveLength(1);
        
        // Assert schema mappings
        const p = res.body.data[0];
        expect(p._id).toBe('60c72b2f9b1d8a001f8e0001');
        expect(p.policyNumber).toBe('POL-ACTIVE-1');
        expect(p.policyName).toBe('Active Plan A');
        expect(p.policyType).toBe('Life');
        expect(p.coverageAmount).toBe(200000);
        expect(p.premiumAmount).toBe(150);
        expect(p.description).toBe('Life insurance protection package');
        
        // Internal fields must NOT be exposed
        expect(p.status).toBeUndefined();
        expect(p.createdAt).toBeUndefined();
        expect(p.updatedAt).toBeUndefined();
        expect(p.__v).toBeUndefined();
      });

      it('should handle empty results correctly returning empty data array', async () => {
        (Policy.find as jest.Mock).mockResolvedValue([]);

        const res = await request(app).get('/api/policies/public');
        
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toEqual([]);
      });
    });

    describe('PUT /api/policies/:id', () => {
      it('should update details successfully', async () => {
        const mockPolicyId = '60c72b2f9b1d8a001f8e5678';
        const existingPolicy = {
          _id: mockPolicyId,
          policyNumber: 'POL-OLD',
          policyName: 'Old Plan'
        };
        const updatedPolicy = {
          _id: mockPolicyId,
          policyNumber: 'POL-NEW',
          policyName: 'New Plan'
        };

        (Policy.findById as jest.Mock).mockResolvedValue(existingPolicy);
        // Mock uniqueness query finding nothing
        (Policy.findOne as jest.Mock).mockResolvedValue(null);
        (Policy.findByIdAndUpdate as jest.Mock).mockResolvedValue(updatedPolicy);

        const res = await request(app)
          .put(`/api/policies/${mockPolicyId}`)
          .send({ policyNumber: 'POL-NEW', policyName: 'New Plan' });

        expect(res.status).toBe(200);
        expect(res.body.message).toContain('updated successfully');
        expect(res.body.data.policyNumber).toBe('POL-NEW');
      });
    });
  });
});
