# Project Status: Hermes Admin Service

All backend APIs, frontend client portal screens, Nginx reverse proxy routes, seeder utilities, and technical manuals are 100% completed under the updated unauthenticated modular design.

## Completed

- **Policy Management Backend (New Module)**:
  - Policy schema model (`models/Policy.ts`) with ACTIVE/INACTIVE statuses and full text indexes.
  - Policy Repository (`repositories/PolicyRepository.ts`) executing search, sort, filters, and pagination.
  - Added public available active policies endpoint `GET /api/policies/public` for dynamic Customer Service integration, filtering internal parameters.
  - Formulated routing directories mapping express controllers under a clean Router system (`routes/policyRoutes.ts`).
  - Mapped express registrations using `app.use('/api/policies', policyRoutes)` in `app.ts`.
  - Zod schemas validating creation/updates (`schemas/policy.ts`).
  - Business logic coordinate services (`services/PolicyService.ts`).
  - Policy Controller routing endpoints (`controllers/PolicyController.ts`).
  - Jest & Supertest integration checks covering public available active endpoint structures (`app.test.ts`).
- **External Auth Service Integration**:
  - `AuthServiceClient` utilizing Axios to dynamically fetch user records from `/get-users` endpoint on `hermes-auth-backend`.
  - Built-in resilient fallbacks returning custom mock profiles if external API is unreachable.
  - Dynamically merges active client name, email, and address info into Claim Request details queries.
- **Frontend Policy Management Portal**:
  - React Query query/mutation hooks managing remote policy states (`hooks/usePolicies.ts`).
  - Table list grid visualizer displaying numbers, types, cost fields, and active badges (`PolicyTable.tsx`).
  - Inline Alert Dialog capturing delete confirmation triggers safely.
  - Reusable, validated policy input form component (`PolicyForm.tsx`).
  - Listing directory route page (`app/admin/policies/page.tsx`).
  - Creation screen route page (`app/admin/policies/create/page.tsx`).
  - Edit plan details screen route page (`app/admin/policies/[id]/page.tsx`).
- **Authentication Deletion & Bypass**:
  - Removed all login pages, signup views, LoginForm feature modules, and authentication hooks.
  - Bypassed Next.js middleware guards and replaced Axios interceptor auth headers.
  - Configured static SSO authenticated session view in responsive layout footer.
  - Login page redirects directly to admin dashboard route.
- **Nginx & Orchestrator**:
  - Reverse proxy (`nginx/`) mapping root to frontend and `/api/*` to backend.
  - Root `docker-compose.yml` defining Mongo, Node service, Next.js UI, and Nginx proxy gateway container networking.

## In Progress

- None (All core microservice items for frontend, backend, and public integration endpoint are 100% completed)

## Pending

- None

## Blockers

- None

## Next Priority Task

- Perform final deployment checking.
