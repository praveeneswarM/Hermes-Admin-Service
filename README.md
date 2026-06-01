# Hermes Admin Service

Production-ready microservice module for the **Hermes Insurance Platform** admin actions. It comprises:
1. **admin-ui**: A Next.js 15 app router web application for monitoring, reviewing, approving, and rejecting claims.
2. **admin-service**: A Node.js/Express.js REST API backend connected to MongoDB.
3. **nginx**: An Nginx reverse proxy serving the Next.js UI on `/` and routing APIs to the Express service under `/api/*`.

---

## Folder Structure

```text
Hermes-Admin-Service/
├── admin-service/                 # Backend Node.js/Express API Service
│   ├── src/
│   │   ├── config/                # Environment configuration settings
│   │   ├── controllers/           # Route handler controllers (Admin, Auth)
│   │   ├── middleware/            # JWT validation and Role Gating
│   │   ├── models/                # Mongoose Database models (InsuranceRequest)
│   │   ├── repositories/          # Mongoose db aggregation/query repository
│   │   ├── schemas/               # Request validation schemas (Zod contracts)
│   │   ├── services/              # Business logic & Azure SAS Storage Service
│   │   ├── utils/                 # Database seed script
│   │   ├── app.ts                 # Express routing registry
│   │   └── index.ts               # Express entrypoint server connection
│   ├── Dockerfile                 # Docker configuration for Express API
│   ├── jest.config.js             # Jest testing configuration
│   └── package.json               # Backend dependencies and dev scripts
├── admin-ui/                      # Frontend Next.js 15 Web Application
│   ├── src/
│   │   ├── app/                   # Next.js App Router (Layouts & Routes)
│   │   ├── components/            # UI components (ShadCN primitives)
│   │   ├── constants/             # Routes and statuses setup
│   │   ├── features/              # Feature modules (Dashboard, Verification)
│   │   ├── hooks/                 # React hooks (useAuth, query hooks)
│   │   ├── lib/                   # API client (Axios) and utility helpers
│   │   └── types/                 # Typescript interface models
│   ├── Dockerfile                 # Multi-stage standalone Next.js build
│   └── package.json               # Frontend dependencies and dev scripts
├── nginx/                         # Reverse Proxy Gateway
│   ├── nginx.conf                 # Proxy config mapping routes and CORS
│   └── Dockerfile                 # Docker wrapper for Nginx Alpine
├── docker-compose.yml             # Local Docker Orchestration file
└── README.md                      # Project manual
```

---

## Technology Stack
- **Frontend**: Next.js 15 (App Router, Standalone builds), TypeScript, React Query, Tailwind CSS, ShadCN Components (22 primitives generated via ShadCN MCP Server).
- **Backend**: Node.js, Express.js, TypeScript, Mongoose (MongoDB ODM), JWT Verification middleware, Azure Blob Storage SDK, Zod schema validator, Jest & Supertest.
- **Proxy**: Nginx Reverse Proxy container.
- **Deployment Platform**: Azure App Services, MongoDB Atlas, Azure Blob Storage.

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 22+
- MongoDB installed locally (listening on port `27017`)
- Docker Desktop (Optional for Compose runs)

### 1. Run via Docker Compose (Recommended)
This spins up MongoDB, the Express backend, the Next.js UI, and the Nginx Gateway:
```bash
# Build and run all container services
docker-compose up --build
```
After successful startup, open your browser at:
- Frontend Dashboard: [http://localhost](http://localhost)
- Backend API Gateway: [http://localhost/api/health](http://localhost/api/health)

### 2. Manual Startup

**A. Seed & Start Backend API Service**:
```bash
cd admin-service
npm install

# Build environment file
cp .env.example .env

# Run database seeder to populate mock claims
npx ts-node src/utils/seed.ts

# Start developer server (hot-reloading)
npm run dev

# Run unit tests
npm run test
```

**B. Start Frontend UI**:
```bash
cd ../admin-ui
npm install

# Build environment file
cp .env.example .env

# Start Next.js local server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (if running without Nginx proxy).

---

## Environment Variables

### Backend Configuration (`admin-service/.env`)
- `PORT`: Port the express application listens to (default `5000`).
- `MONGODB_URI`: Database connection URI (default `mongodb://localhost:27017/hermes-admin`).
- `JWT_SECRET`: Signature key for validating user tokens.
- `AZURE_STORAGE_CONNECTION_STRING`: Azure storage accounts connection details.
- `AZURE_STORAGE_CONTAINER`: Blob container storing insurance files (default `insurance-documents`).
- `CORS_ORIGIN`: Allowed origins (default `http://localhost:3000`).
- `NODE_ENV`: Execution lifecycle context (`development` or `production`).

### Frontend Configuration (`admin-ui/.env`)
- `NEXT_PUBLIC_API_URL`: Backend endpoint prefix (default `http://localhost:5000/api` or `http://localhost/api` when routed through Nginx proxy).

---

## API Documentation

All endpoints require standard `Authorization: Bearer <token>` token validation (except health status and mocked auth login).

- `GET /api/health`: Check API service health (UP status indicator).
- `GET /api/admin/dashboard/stats`: Returns count status aggregates (`total`, `pending`, `approved`, `rejected`).
- `GET /api/admin/dashboard/analytics`: Returns lists grouped by year/month for graph visuals.
- `GET /api/admin/insurances`: Search, filter, paginate, and list all submitted claim records.
- `GET /api/admin/insurances/:id`: Get full details of a specific claim including a dynamically generated Azure Blob SAS URL.
- `POST /api/admin/insurances/:id/approve`: Approve a claim. Accepts optional `{ remarks }`.
- `POST /api/admin/insurances/:id/reject`: Reject a claim. Requires `{ remarks }` (min 5 characters).
- `GET /api/policies/public`: Returns all ACTIVE insurance policies.

### Customer Service Integration
- **Endpoint**: `GET /api/policies/public`
- **Purpose**: Used by Hermes Customer Service to list available ACTIVE insurance policies.
- **Sample Response**:
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "6892a1",
        "policyNumber": "POL001",
        "policyName": "Health Insurance Premium",
        "policyType": "Health",
        "coverageAmount": 1000000,
        "premiumAmount": 5000,
        "description": "Comprehensive health coverage"
      }
    ]
  }
  ```

---

## Security Design

1. **SSO Authentication Delegation**: Access routes are verified after successful authentication handled by Hermes Auth Service. Local login layers are stripped to focus strictly on admin business logic.
2. **Secure Blob Access**: Policies PDFs are never publicly exposed. The backend generates a secure Shared Access Signature (SAS) token on-the-fly when details are fetched, granting the client Read-only access for exactly 1 hour.
3. **Local Fallback**: If Azure Storage credentials are not set, the service redirects request URLs to a secure local mock path (`/mock-documents/...`) which serves dummy PDF placeholders, allowing testing without cloud connections.
4. **Input Sanitization & Schema Safety**: Express route payloads are sanitized and validated at runtime using **Zod** validator schemas.
