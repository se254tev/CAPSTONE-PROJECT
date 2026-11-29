# MifugoCare Admin Dashboard

Production-oriented React and TypeScript administration interface for the MifugoCare goat disease detection system.

## Run locally

```bash
npm install
npm run dev
```

Open the URL reported by Vite, normally `http://localhost:5173`.

## Configure the backend

Copy `.env.example` to `.env` and set the centralized REST API URL:

```bash
VITE_API_BASE_URL=http://localhost:8000/api
```

The Axios client in `src/services/api.ts` attaches a JWT access token from `mifugocare_access_token` and redirects to `/login` after a 401 response.
The dashboard route also checks `GET /auth/me` before rendering. Frontend checks are only a usability layer: the backend must authenticate and authorize every protected operation and enforce administrator roles.

## Build

```bash
npm run build
```

The dashboard does not contain fake operational statistics. At present, sign-in is the only implemented API operation; the module pages do not load or mutate backend data. A configured API URL alone does not mean an endpoint is connected. Actions without an implemented API operation are disabled and identified as unavailable.

## Backend work required

The repository contains no backend implementation for the admin dashboard. The following are required API contracts, not existing endpoints:

- **Authentication:** `POST /auth/login` must issue an administrator token; `GET /auth/me` must validate it and return the authenticated identity and roles. Wire the documented `POST /auth/logout` operation to revoke the session. The current client stores the access token in `localStorage`; replace this with a secure, `HttpOnly`, `Secure`, `SameSite` cookie when the backend supports cookie-based sessions.
- **Overview:** `GET /admin/dashboard?from={date}&to={date}` for summary counts, detection trends, cases by disease, recent activity, and service health.
- **Farmers and goats:** paginated `GET` plus authorized `POST`, `GET /{id}`, `PATCH /{id}`, and (where policy permits) `DELETE /{id}` operations. Goat records also need farmer assignment and health/detection history.
- **Disease detections:** paginated/filterable `GET /admin/detections`, a case detail endpoint, and an authorized veterinary review/status operation. Preserve AI predictions separately from confirmed diagnoses.
- **AI models:** model/version listing and metrics, validated upload, activation, deactivation, and rollback operations with server-side confirmation and audit records.
- **Veterinary officers:** list/detail/create/update, activation, case assignment, and intervention progress operations.
- **Knowledge base and educational content:** list/detail/create/update/delete, publish-state operations, multilingual fields, and validated image upload.
- **USSD/SMS:** interaction and delivery-history queries, template CRUD, and provider health status.
- **Notifications:** list/history, mark-read, and authorized announcement operations.
- **Reports:** filterable report generation and exports (PDF/Excel) that use the same validated filters as the report view.
- **Users and roles:** user/role/permission CRUD and account activation operations, enforced by the backend.
- **Audit logs:** read-only, filterable activity queries; the backend must prevent modification or deletion by dashboard users.
- **Settings:** authorized read/update operations with server-side validation and persistence.

Until these contracts are implemented and connected, the corresponding modules are informational placeholders and their data operations cannot be tested end to end.

## Current validation limits

`package.json` has no test script or browser/unit-test dependencies. Run `npm run build` for TypeScript and production-build validation. Backend-dependent behavior requires a running API with the contracts above; frontend-only checks cannot establish authorization, persistence, provider connectivity, or data accuracy.
