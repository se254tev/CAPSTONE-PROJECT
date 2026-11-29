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

## Build

```bash
npm run build
```

The dashboard intentionally does not contain fake operational statistics. Unconfigured API data is shown as unavailable, and modules prepared for live API integration show waiting states until endpoints respond.
