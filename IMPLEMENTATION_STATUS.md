# Hermes Admin Service Status

## Completed

* **Backend Express Application Structure**: Core Node.js/Express.js service configured with TypeScript.
* **Backend MongoDB Schema & Repository**: `InsuranceRequest` and `Policy` Mongoose models, and their query repositories are fully set up. Added a custom `findActive()` method in repository.
* **Backend Business Logic**: Service layout `InsuranceRequestService`, `PolicyService`, and `AzureStorageService`. Added a custom `getAvailablePolicies()` in service layer to filter private fields.
* **Backend API Controllers**: `AdminController` and `PolicyController`. Added a custom `getAvailablePolicies()` action mapping active ones in Controller.
* **Backend Router Layer**: Formulated a unified Express Router file `routes/policyRoutes.ts` mapping policies requests under `/api/policies` and registering the public available policies endpoint `/public`.
* **Backend Express Registration**: Registered `app.use('/api/policies', policyRoutes)` in `app.ts`.
* **Backend Test Suite**: Complete unit tests covering public available active endpoint structures, list parameters, metrics, claim updates, and Policy CRUD operations.
* **Auth Service Integration**: `AuthServiceClient` mapping axios calls to external `hermes-auth-backend` with built-in resilient mock fallbacks.
* **Frontend UI Primitives**: 21 ShadCN components downloaded via MCP server and ready to compose.
* **Frontend Core Utilities**: Formatter utilities (`cn`, currency, and date helper methods), API fetch client with bypassed interceptors, global routes/status configurations, and model interfaces.
* **Frontend Infrastructure & Pages**: Custom styling (`globals.css`), query provider wrappers, query/mutation hooks (`useInsuranceRequests.ts`, `usePolicies.ts`), Next.js bypass middleware, layout wrappers, and redirect entries.
* **Frontend Modular Features**: Policy grids (`PolicyTable.tsx`), policy forms (`PolicyForm.tsx`), stats grids (`StatsCards.tsx`), ComposedCharts trends (`TrendsChart.tsx`), recent table trackers (`RecentRequestsTable.tsx`), status filtering tables (`InsuranceTable.tsx`), PDF review frame (`PdfViewer.tsx`), decision models (`ApproveDialog.tsx`, `RejectDialog.tsx`).
* **Frontend Route Screens**: Dashboards (`admin/dashboard/page.tsx`), lists verification grid (`admin/insurances/page.tsx`), detailed review layouts (`admin/insurances/[id]/page.tsx`), policies listing (`admin/policies/page.tsx`), policy creation (`admin/policies/create/page.tsx`), and policy edits (`admin/policies/[id]/page.tsx`).
* **Nginx Reverse Proxy Gateway**: Nginx configuration (`nginx.conf`) and Docker file packaging (`Dockerfile`).
* **Orchestration & Seeds**: Database seeder utility (`seed.ts`), local environment bindings (`.env.example`, `.env`), dockerignores, and root multi-container Orchestrator (`docker-compose.yml`).

## In Progress

* None

## Pending

* None

## Blockers

* None

## Next Priority Task

* Complete handoff details with example curl calls.
