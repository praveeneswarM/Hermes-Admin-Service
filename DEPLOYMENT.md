# Hermes Admin Service: Deployment Guide

This document covers build configurations, environment setups, Docker commands, and cloud deployment guides on Azure App Service.

## admin-ui Deployment

The frontend Next.js application compiles into a standalone production package:
- **Build Output**: Configured with `output: 'standalone'` in Next.js config to build a highly optimized Node server containing only runtime dependencies.
- **Port**: Listens on port `3000`.

### Environment Variables
| Variable | Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Base REST backend endpoint consumed by client-side queries |

---

## admin-service Deployment

The backend Node/Express application runs via TypeScript compiler compilation:
- **Build Output**: Compiles TypeScript files into a production-ready `dist/` directory.
- **Port**: Listens on port `5000`.

### Environment Variables
| Variable | Example Value | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | Port Express list calls |
| `MONGODB_URI` | `mongodb://localhost:27017/hermes-admin` | Database endpoint connection |
| `JWT_SECRET` | `secret-key` | Signature secret for verifying Auth JWTs |
| `AZURE_STORAGE_CONNECTION_STRING` | `AccountName=...;AccountKey=...` | Azure Blob storage credentials |
| `AZURE_STORAGE_CONTAINER` | `insurance-documents` | Destination blob container |
| `CORS_ORIGIN` | `http://localhost:3000` | Allowed web CORS source |
| `NODE_ENV` | `production` | Execution environment |

---

## nginx Deployment

NGINX runs inside a Docker container using a configured reverse proxy:
- **Port**: Listens on port `80` (HTTP) and `443` (HTTPS setup ready).
- **Docker Wrapper**: Leverages standard alpine NGINX builds to load custom config mappings.

---

## Azure App Service Configuration

Both UI and API services run on **Azure App Services**:

### Step 1: Resource Setup
- Create an Azure App Service Plan (B1 or higher recommended for custom Docker runtimes).
- Provision an App Service for `admin-ui` (Linux, Node 22).
- Provision an App Service for `admin-service` (Linux, Node 22).
- Add a shared Azure Blob Storage Account containing a container named `insurance-documents`.
- Setup a MongoDB Atlas database cluster on Azure, configuring Network Access Rules to allow connections from the App Services.

### Step 2: Environment Setup
Inside the Azure Portal, configure App Settings for both services corresponding to the variables defined above.

---

## Build and Run Commands

### 1. Manual Development Startup
For launching services locally:

**Backend Service**:
```bash
cd admin-service
npm install
# Compile and Start dev environment
npm run dev
# Run Jest tests
npm run test
```

**Frontend UI**:
```bash
cd admin-ui
npm install
# Run Next.js hot-reloading dev server
npm run dev
```

### 2. Docker Execution
Launch the complete container cluster locally:
```bash
# Build and run MongoDB, Express APIs, Next.js UI, and NGINX Proxy
docker-compose up --build
```

---

## CI/CD Recommendations

Use **GitHub Actions** to automate production pipelines:

### 1. Backend Integration Workflow
- Triggered on PRs or merges to `main`.
- Actions:
  1. Installs npm dependencies.
  2. Runs typescript syntax checks.
  3. Executes Jest unit tests.
  4. Build docker image and push to Azure Container Registry (ACR).
  5. Triggers Azure Web App update to redeploy the new container.

### 2. Frontend Integration Workflow
- Triggered on PRs or merges to `main`.
- Actions:
  1. Installs npm dependencies.
  2. Runs next build.
  3. Pushes standalone docker bundle to Azure Container Registry.
  4. Initiates Next.js App Service deployment updates.
