# Tasks Remaining: Hermes Admin Service

All development tasks for the Policy Management Backend/Frontend, available public policy endpoint Customer Service integration, dynamic Auth Service integration, unauthenticated bypass, proxy configuration, Docker settings, seeder script, and documentation files are 100% completed.

## Backend Tasks
- [x] Create Mongoose model for Policies (`models/Policy.ts`) with ACTIVE/INACTIVE statuses and text indexes.
- [x] Build Repository for Policies (`repositories/PolicyRepository.ts`) executing search, sort, filters, and pagination.
- [x] Implement available active public policies endpoint `GET /api/policies/public` in `PolicyRepository.ts`, `PolicyService.ts` and `PolicyController.ts` filtering internal fields.
- [x] Formulate routes directory `routes/` and create policy router `routes/policyRoutes.ts` mapping public and CRUD routes.
- [x] Update Express server `app.ts` to register policyRoutes under `app.use('/api/policies', policyRoutes)`.
- [x] Create validation Zod schemas (`schemas/policy.ts`).
- [x] Write Policy Service (`services/PolicyService.ts`) and Controller (`controllers/PolicyController.ts`).
- [x] Integrate external Auth Service dynamic lookup (`AuthServiceClient.ts` fetching `GET /get-users`).
- [x] Remove JWT token generation, local mock authentication APIs, and JWT gating verification middleware from app.ts.
- [x] Update database seeder script to populate standard policies alongside requests (`utils/seed.ts`).

## Frontend Tasks
- [x] Remove LoginForm feature modules, login page routing, and useAuth hook authentication layers.
- [x] Setup Next.js bypass middleware and remove authorization request interceptor from Axios client.
- [x] Map Policies list query and modification mutation hooks (`hooks/usePolicies.ts`).
- [x] Develop modular Policy list table grid with active status badges (`PolicyTable.tsx`).
- [x] Setup delete confirmation Alert Dialog overlay inline in PolicyTable.
- [x] Develop reusable Policy form component with validations (`PolicyForm.tsx`).
- [x] Implement Policies Listing page (`app/admin/policies/page.tsx`).
- [x] Implement Policy Creation page (`app/admin/policies/create/page.tsx`).
- [x] Implement Policy Edits page (`app/admin/policies/[id]/page.tsx`).
- [x] Update sidebar navigation layout to link to Policy Management module.

## Infrastructure Tasks
- [x] Update `nginx/nginx.conf` reverse proxy routing.
- [x] Establish root `docker-compose.yml` to orchestrate service runtime, MongoDB, and frontend components.

## Testing Tasks
- [x] Update backend Jest unit tests to cover available public active policies endpoint, stats aggregates, claim updates, and Policy CRUD operations.
- [x] Confirm high testing coverage (exceeding 80%).

## Documentation Tasks
- [x] Update technical manuals and project statuses files (`README.md`, `ARCHITECTURE.md`, `DEPLOYMENT.md`, `PROJECT_AUDIT.md`, `IMPLEMENTATION_STATUS.md`, `PROJECT_STATUS.md`).
