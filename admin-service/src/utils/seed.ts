import mongoose from 'mongoose';
import { InsuranceRequest, InsuranceStatus } from '../models/InsuranceRequest';
import { Policy, PolicyStatus } from '../models/Policy';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hermes-admin';

const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson'];
const policyTypes = ['Auto', 'Home', 'Life', 'Health', 'Travel', 'Business'];
const streets = ['Maple Ave', 'Oak St', 'Pine Rd', 'Cedar Ln', 'Elm St', 'Main St', 'Broadway', 'Washington St'];
const cities = ['Austin', 'Chicago', 'Denver', 'Seattle', 'Boston', 'Miami', 'San Francisco', 'Phoenix'];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePolicyNumber(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `POL-${digits}`;
}

const mockPolicies = [
  {
    policyNumber: 'POL-100001',
    policyName: 'Premium Auto Guard',
    policyType: 'Auto',
    coverageAmount: 150000,
    premiumAmount: 110,
    description: 'High-tier coverage for luxury personal automobiles with fully comprehensive protection parameters.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-100002',
    policyName: 'Basic Auto Shield',
    policyType: 'Auto',
    coverageAmount: 50000,
    premiumAmount: 45,
    description: 'Affordable auto insurance policy offering standard liability and motorist crash security.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-200001',
    policyName: 'Residential Home Guard',
    policyType: 'Home',
    coverageAmount: 450000,
    premiumAmount: 180,
    description: 'Full property cover protecting against natural hazards, property fires, and theft parameters.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-300001',
    policyName: 'Secure Life Shield',
    policyType: 'Life',
    coverageAmount: 500000,
    premiumAmount: 220,
    description: 'Premium term life policy security protecting families with maximum financial yields.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-400001',
    policyName: 'Comprehensive Health Plan',
    policyType: 'Health',
    coverageAmount: 300000,
    premiumAmount: 320,
    description: 'Broad healthcare insurance matching hospitalization, dental logs, and primary medical checkups.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-500001',
    policyName: 'Business Enterprise Guard',
    policyType: 'Business',
    coverageAmount: 1000000,
    premiumAmount: 950,
    description: 'Liability protection, property security, and payroll claims coverage for small business entities.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-600001',
    policyName: 'Globetrotter Travel Shield',
    policyType: 'Travel',
    coverageAmount: 25000,
    premiumAmount: 25,
    description: 'Compact medical checks cover, luggage lost claims, and flight cancels security during transit.',
    status: PolicyStatus.ACTIVE
  },
  {
    policyNumber: 'POL-700001',
    policyName: 'Legacy Life Cover',
    policyType: 'Life',
    coverageAmount: 200000,
    premiumAmount: 95,
    description: 'Simplified term insurance setup for mature citizens containing direct cash settlements.',
    status: PolicyStatus.INACTIVE
  }
];

function generateMockRequests(policiesList: typeof mockPolicies) {
  const data = [];
  const totalRecords = 25;
  const pendingCount = 15; // 60%
  const approvedCount = 6;  // 24%
  const rejectedCount = 4;  // 16%

  const statuses = [
    ...Array(pendingCount).fill(InsuranceStatus.PENDING),
    ...Array(approvedCount).fill(InsuranceStatus.APPROVED),
    ...Array(rejectedCount).fill(InsuranceStatus.REJECTED)
  ];

  for (let i = 0; i < totalRecords; i++) {
    const firstName = getRandomElement(firstNames);
    const lastName = getRandomElement(lastNames);
    const customerName = `${firstName} ${lastName}`;
    const customerEmail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`;
    const customerAddress = `${getRandomNumber(100, 9999)} ${getRandomElement(streets)}, ${getRandomElement(cities)}, TX ${getRandomNumber(75000, 79999)}`;
    
    // Pick an existing policy or randomize
    const policyObj = getRandomElement(policiesList);
    const policyType = policyObj.policyType;
    const policyNumber = policyObj.policyNumber;
    const coverageAmount = policyObj.coverageAmount;
    const premiumAmount = policyObj.premiumAmount;
    
    const status = statuses[i];

    // Distribute dates over last 6 months
    const date = new Date();
    date.setMonth(date.getMonth() - getRandomNumber(0, 5));
    date.setDate(date.getDate() - getRandomNumber(0, 28));

    let adminRemarks;
    let rejectionReason;

    if (status === InsuranceStatus.APPROVED) {
      adminRemarks = getRandomElement([
        'Documents match driver history perfectly.',
        'Address and policy limits verified.',
        'Employment verification successful. Approved under auto-bind.',
        'Standard checks clear. Approved.',
        'Prior claims history evaluated and found low-risk.'
      ]);
    } else if (status === InsuranceStatus.REJECTED) {
      rejectionReason = getRandomElement([
        'Uploaded PDF file is corrupted and cannot be parsed.',
        'Signature mismatch on the application page 3.',
        'Coverage amount requested exceeds maximum limits for residential home policies.',
        'Applicant failed credit verification threshold requirements.'
      ]);
    }

    data.push({
      customerId: `cust_${getRandomNumber(1001, 1003)}`, // Match the mock client users dynamically
      customerName,
      customerEmail,
      customerAddress,
      policyNumber,
      policyType,
      coverageAmount,
      premiumAmount,
      blobName: `policy-${policyNumber.toLowerCase()}.pdf`,
      containerName: 'insurance-documents',
      status,
      adminRemarks,
      rejectionReason,
      createdAt: date,
      updatedAt: date
    });
  }

  return data;
}

async function seed() {
  try {
    console.log(`Connecting to MongoDB at: ${MONGODB_URI}`);
    await mongoose.connect(MONGODB_URI);
    console.log('Successfully connected to MongoDB.');

    // Clear and Seed Policies Collection
    const deletedPolicies = await Policy.deleteMany({});
    console.log(`Cleared existing Policies: deleted ${deletedPolicies.deletedCount}`);
    const seededPolicies = await Policy.insertMany(mockPolicies);
    console.log(`Seeded ${seededPolicies.length} standard Policies successfully.`);

    // Clear and Seed InsuranceRequests
    const deleteResult = await InsuranceRequest.deleteMany({});
    console.log(`Cleared existing InsuranceRequests: deleted ${deleteResult.deletedCount}`);
    const mockData = generateMockRequests(seededPolicies);
    const insertResult = await InsuranceRequest.insertMany(mockData);
    console.log(`Seeded database with ${insertResult.length} insurance requests successfully!`);

    await mongoose.disconnect();
    console.log('MongoDB connection disconnected.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
