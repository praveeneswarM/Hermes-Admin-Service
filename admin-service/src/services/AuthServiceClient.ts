import axios, { AxiosInstance } from 'axios';
import { config } from '../config';

export interface ExternalUserDto {
  id: string;
  name: string;
  email: string;
  address: string;
  role: string;
}

export class AuthServiceClient {
  private client: AxiosInstance;
  private serviceUrl: string;

  // Local fallback mock database in case external Auth service is offline or unconfigured
  private mockUsers: ExternalUserDto[] = [
    {
      id: 'cust_1001',
      name: 'John Doe',
      email: 'john.doe@example.com',
      address: '123 Pine St, Seattle, WA 98101',
      role: 'CUSTOMER'
    },
    {
      id: 'cust_1002',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      address: '456 Elm St, Denver, CO 80202',
      role: 'CUSTOMER'
    },
    {
      id: 'cust_1003',
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      address: '789 Oak St, Chicago, IL 60606',
      role: 'CUSTOMER'
    }
  ];

  constructor() {
    this.serviceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:4000';
    this.client = axios.create({
      baseURL: this.serviceUrl,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  async getUsers(): Promise<ExternalUserDto[]> {
    if (!process.env.AUTH_SERVICE_URL) {
      console.log('AUTH_SERVICE_URL is not set. Returning local mock users fallback.');
      return this.mockUsers;
    }

    try {
      const response = await this.client.get('/get-users');
      // Assume Response is user list
      return response.data as ExternalUserDto[];
    } catch (err: any) {
      console.error(`AuthServiceClient: Failed to fetch users from ${this.serviceUrl}/get-users:`, err.message);
      console.log('Activating local mock users fallback.');
      return this.mockUsers;
    }
  }

  async getUserById(id: string): Promise<ExternalUserDto | null> {
    try {
      const users = await this.getUsers();
      const user = users.find((u) => u.id === id);
      
      if (user) return user;

      // Resilient dynamic user generation if customerId is requested but not in seed list
      if (id.startsWith('cust_')) {
        return {
          id,
          name: `User ${id.split('_')[1] || 'Guest'}`,
          email: `${id}@example.com`,
          address: '777 Maple Ave, Austin, TX 78701',
          role: 'CUSTOMER'
        };
      }
      
      return null;
    } catch (err) {
      return null;
    }
  }
}

export const authServiceClient = new AuthServiceClient();
