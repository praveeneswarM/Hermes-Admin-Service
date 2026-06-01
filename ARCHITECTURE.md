# Hermes Admin Service: Technical Architecture

This document describes the design patterns, system architecture, database layouts, and API topologies for the **Hermes Admin Service**.

## Service Communication Diagram

```text
               +-----------------------+
               |      Client Browser   |
               +-----------+-----------+
                           |
                           | HTTPS (port 80/443)
                           v
               +-----------+-----------+
               |     NGINX Reverse     |
               |         Proxy         |
               +-----+-----------+-----+
                     |           |
        Path: /      |           | Path: /api/*
                     v           v
       +-------------+--+    +---+-------------+
       |   Admin UI     |    |  Admin Service  |
       |  (Next.js 15)  |    | (Express Node)  |
       +----------------+    +---+---+---+-----+
                                 |   |   |
                                 |   |   +-------------------+
                   Dynamic Users |   |                       |
               get-users request |   |                       |
                                 v   v                       v
               +-----------------+  +---------+---+  +-------------+
               |   Hermes Auth   |  |   MongoDB   |  | Azure Blob  |
               |     Service     |  |  Database   |  |   Storage   |
               +-----------------+  +-------------+  +-------------+
```

---

## Architecture Design Updates (No local Auth)

In this iteration, the Admin Service focuses strictly on business functionality. All local login, signup, forgot password, JWT generation, and token validation layers have been completely removed:
1. **Authentication Handling**: Devolved entirely to the central **Hermes Auth Service**. The Admin Service assumes client requests are pre-authorized via SSO and focuses only on executing requested business tasks.
2. **Dynamic User Integration**: Customer parameters are not stored locally. The service connects to `hermes-auth-backend` via Axios using the `AuthServiceClient` to fetch details dynamically on demand.

---

## Policy Management Module (New Module)

The Admin Service owns and manages Policy plans consumed by the Customer Service.

### Collection: `Policy`
| Field Name | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectId | MongoDB unique index |
| `policyNumber` | String | Unique policy index identifier (e.g. POL-100001) |
| `policyName` | String | Commercial policy display name |
| `policyType` | String | Category type (e.g. Auto, Home, Health, Life) |
| `coverageAmount` | Number | Financial limit insured |
| `premiumAmount` | Number | Monthly cost value |
| `description` | String | Broad textual summary of limits and rules |
| `status` | String | Enum status: `ACTIVE`, `INACTIVE` |
| `createdAt` | Date | Creation timestamp |
| `updatedAt` | Date | Modification timestamp |

---

## Database Design

### Collection: `InsuranceRequest`
Stores policy applications submitted by clients.

| Field Name | Type | Description |
| :--- | :--- | :--- |
| `_id` | ObjectId | MongoDB unique index |
| `customerId` | String | Unique ID of client, referenced in external Auth Service |
| `customerName` | String | Cached customer name fallback |
| `customerEmail` | String | Cached customer email fallback |
| `customerAddress` | String | Cached customer address fallback |
| `policyNumber` | String | Associated policy identifier |
| `policyType` | String | Policy category |
| `coverageAmount` | Number | Financial amount insured |
| `premiumAmount` | Number | Monthly premium cost |
| `blobName` | String | Document identifier in Azure Blob Storage |
| `containerName` | String | Target Azure storage container |
| `status` | String | Enum status: `PENDING`, `APPROVED`, `REJECTED` |
| `adminRemarks` | String | Remarks logged during approval |
| `rejectionReason` | String | Justification logged during rejection |
| `createdAt` | Date | Record creation timestamp |
| `updatedAt` | Date | Record modification timestamp |

---

## API Specifications

All endpoints reside under `/api/` prefix.

### Policy Management APIs (Owner: Admin Service)
- `GET /api/policies`: Get all policies (supports pagination, search, status filters, and sorting).
- `GET /api/policies/:id`: Fetch specific policy details by ID.
- `POST /api/policies`: Create a new policy. Body validation: Zod schema.
- `PUT /api/policies/:id`: Modify an existing policy by ID.
- `DELETE /api/policies/:id`: Remove a policy plan.

### Insurance Verification APIs
- `GET /api/admin/dashboard/stats`: Returns aggregated stats counts.
- `GET /api/admin/dashboard/analytics`: Returns monthly claims counts.
- `GET /api/admin/insurances`: Query, filter, and paginate submitted claims.
- `GET /api/admin/insurances/:id`: Get claim details (calls external `AuthServiceClient` to fetch up-to-date customer name, email, and address dynamically).
- `POST /api/admin/insurances/:id/approve`: Approve a claim. Accepts optional `{ remarks }`.
- `POST /api/admin/insurances/:id/reject`: Reject a claim. Requires mandatory `{ remarks }`.
