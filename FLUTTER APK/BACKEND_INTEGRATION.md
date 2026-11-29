# MifugoCare backend integration

## Scope

This document describes livestock-only API contracts. Crop management, general weather and
general agricultural information are not part of the current implementation.

## Configuration

Set the API base URL at build time:

```powershell
flutter run --dart-define=API_BASE_URL=https://api.example.com
flutter build apk --release --dart-define=API_BASE_URL=https://api.example.com
```

Do not place API secrets, passwords or private keys in Flutter source or build commands.

## Authentication

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/password-reset/request`
- `POST /auth/logout`
- `GET /auth/me`

Use secure storage for access and refresh tokens. Protect authenticated routes until session
validation succeeds.

## Livestock

- `GET /livestock/animals`
- `POST /livestock/animals`
- `GET /livestock/animals/{id}`
- `PATCH /livestock/animals/{id}`
- `DELETE /livestock/animals/{id}`
- `GET /livestock/animals/{id}/health-records`

## Screening and reports

- `POST /livestock/screening` (multipart image and symptom data)
- `GET /livestock/screening/{reference}`
- `GET /livestock/reports`
- `POST /livestock/reports`
- `GET /livestock/reports/{id}`

Screening responses must be clearly identified as preliminary information. Confirmed diagnosis
and medication guidance are veterinary responsibilities.

## Veterinary support

- `GET /livestock/veterinary/officers`
- `GET /livestock/reports/{id}/feedback`
- `POST /livestock/reports/{id}/feedback`

## Notifications

- `GET /livestock/notifications`
- `PATCH /livestock/notifications/{id}/read`

## Response requirements

The backend should return JSON, use pagination for large lists, provide meaningful error
messages and use standard HTTP status codes. Flutter should distinguish network, validation,
authentication and server failures.
