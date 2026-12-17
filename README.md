# Northgate — Laravel Auth API + Expo Requests App

Northgate account access for the ITM 112 / Free Elec. 104 finals project. The
project keeps the full finals feature set — Laravel REST API, Sanctum token auth,
persistent mobile session, list/detail views, create/update/delete flows, filters,
loading and validation states, Stack/Tab navigation, and a physical-device Expo Go
demo — under Northgate branding.

- **Backend:** Laravel 12 REST API with Laravel Sanctum token authentication
- **Mobile:** Expo SDK 58 / React Native app with Expo Router — **Northgate Requests**
- **Web:** React + Vite Northgate account portal (dashboard + session security)
- **Database:** SQLite

Users register or sign in once and stay signed in on the phone through SecureStore.
Each user only sees their own service requests. The mobile app lists, filters,
opens, creates, edits, resolves/reopens, and deletes requests.

---

## Repository structure

```text
.
├── backend/     Laravel API: Sanctum auth, service_requests table, requests CRUD
├── frontend/    Northgate React + Vite account portal (optional web companion)
├── mobile/      Expo / React Native app — Northgate Requests
├── README.md
└── .gitignore
```

---

## Prerequisites

- PHP 8.2+ with the SQLite extension and Composer
- Node.js 20+ and npm
- Expo Go on an Android or iOS phone (SDK 58 compatible)
- Internet access on the PC and phone for the tunnel mode

---

## 1. Start the Laravel API

```powershell
cd backend
composer install
copy .env.example .env
php artisan key:generate
New-Item -ItemType File -Path database/database.sqlite -Force
php artisan migrate:fresh --seed
php artisan serve --host=0.0.0.0 --port=8000
```

On macOS/Linux use `cp .env.example .env` and `touch database/database.sqlite`.

The API runs at `http://127.0.0.1:8000` (and on the PC's LAN address when bound to
`0.0.0.0`). The local demo account is seeded with three sample requests:

- **Email:** `demo@northgate.test`
- **Password:** `Demo1234!`

The backend uses SQLite (`DB_CONNECTION=sqlite`), database-backed cache for login
rate limiting, and `ForceJsonResponse` middleware so every API response is JSON.

---

## 2. Start the Expo mobile app (any phone, no LAN setup)

```powershell
cd mobile
npm install
npm start
```

`npm start` runs `expo start --tunnel --clear`. Scan the QR code printed in the
terminal with **Expo Go** on any phone with internet — the same Wi-Fi, another
network, or mobile data. No `.env` editing and no per-phone setup is needed.

> **New computer:** run `npx expo login` once with a free Expo account before
> `npm start`. Expo's default tunnel provider needs that login to create the
> signed tunnel URL. If the PC and phone are on the same Wi-Fi, `npm run start:lan`
> works without an Expo account.

### How the app finds the API without a hardcoded LAN address

The app derives the server origin from the Expo dev-server URL that delivered the
bundle (`Constants.expoConfig.hostUri`), then sends API requests to
`<same origin>/api/*`. During development those requests hit the Expo Router API
route at `mobile/src/app/api/[...path]+api.ts`, which runs on the computer and
forwards them to Laravel at `http://127.0.0.1:8000`.

```text
Expo Go (any phone)
   │  scan QR → https://<session>.on.expo.app
   ▼
Expo dev server (PC)
   ├── serves the JS bundle
   └── /api/* proxy route ──► Laravel at http://127.0.0.1:8000/api/*
```

That gives one public URL per session for both the app bundle and the API, so a
phone never needs the PC's LAN IP, a port-8000 firewall rule, or a `.env` change.
Expo tunnel URLs rotate whenever Expo restarts, so always scan the current QR.

For a faster same-Wi-Fi session, run `npm run start:lan` instead. The app then
derives the PC's current LAN IP from Expo automatically and uses the same `/api`
proxy, so changing Wi-Fi networks or phones still requires no edits.

`.env` is optional and only needed to point the app at a deployed backend or a
production build (`EXPO_PUBLIC_API_URL=https://your-api.example.com`).

The app's login screen includes a **Use demo** shortcut. See `mobile/README.md`
for tunnel/LAN details and troubleshooting.

---

## 3. Optional Northgate web portal

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

The Vite app runs at `http://localhost:5173` and proxies `/api` to
`http://127.0.0.1:8000`. It provides Northgate registration, sign-in, account
dashboard, and session security (current token details and sign-out). Per the
walkthrough, the Requests CRUD lives in the mobile app only.

---

## Finals requirements and extras

| Requirement / extra | Where it lives |
|---|---|
| Laravel REST API | `backend/` — auth + `/api/requests` |
| Sanctum token auth + persistent mobile session | `AuthController`, `mobile/src/lib/auth.js`, Expo SecureStore key `token` |
| List and detail views | Requests tab + `mobile/src/app/requests/[id].js` |
| At least two write operations | Create request, mark resolved/reopen, edit, delete |
| Loading, pull-to-refresh, validation errors | Loading states, RefreshControl, Laravel `422` errors shown inline |
| Stack + Tab navigation | Expo Router protected Stack + Tabs (**Requests**, **Profile**) |
| README + API docs | This file + `mobile/README.md` |
| Physical-device Expo Go demo | `npm start` → scan tunnel QR on any phone |
| Extra: edit record | `requests/edit.js` + `PATCH /api/requests/{id}` |
| Extra: delete with confirmation | Alert confirmation + `DELETE /api/requests/{id}` |
| Extra: All/Pending/Done-style filters | **All / Open / Resolved** filter chips in the Requests tab |

### CRUD domain: Northgate Requests

Replacing the old task domain, each record is a Northgate service request:

| Field | Rules |
|---|---|
| `subject` | Required string, max 100 characters |
| `details` | Optional string, max 1000 characters |
| `status` | `open` (default on create) or `resolved` |

Resolving/reopening maps to the guide's done/pending write action; editing and
deleting with confirmation are the optional extras.

---

## API reference

Base URL: `http://127.0.0.1:8000/api` (or `<Expo origin>/api` through the mobile
dev proxy).

All responses are JSON. Protected routes require:

```http
Accept: application/json
Content-Type: application/json
Authorization: Bearer <sanctum_token>
```

| Method | Route | Auth | Payload | Success response |
|---|---|---|:---:|---|
| POST | `/api/register` | No | `name`, `email`, `password`, `password_confirmation` | `201` — `message`, `user`, `token`, `token_type` |
| POST | `/api/login` | No | `email`, `password` | `200` — `message`, `user`, `token`, `token_type` |
| GET | `/api/user` | Yes | — | `200` — `user`, `session` (`name`, `created_at`, `last_used_at`) |
| POST | `/api/logout` | Yes | — | `200` — `message` (revokes only the current token) |
| GET | `/api/requests` | Yes | — | `200` — `requests` (newest first, owner only) |
| POST | `/api/requests` | Yes | `subject` (required, max 100), `details` (optional, max 1000) | `201` — `request` (status `open`) |
| GET | `/api/requests/{id}` | Yes | — | `200` — `request` |
| PATCH | `/api/requests/{id}` | Yes | Any of `subject`, `details`, `status` (`open` or `resolved`) | `200` — `request` |
| DELETE | `/api/requests/{id}` | Yes | — | `200` — `message` (`Request deleted`) |

A request object contains `id`, `user_id`, `subject`, `details`, `status`,
`created_at`, and `updated_at`. Requests are looked up through the authenticated
user, so another user's request returns `404` and can never be viewed, edited, or
deleted.

### Auth rules

- Emails are trimmed and lower-cased before lookup.
- Registration requires a unique email and a password of at least 8 characters
  containing letters and numbers (max 72), confirmed by `password_confirmation`.
- Wrong credentials return `422` with an `email` field error.
- Five failed logins for the same email + IP within a minute return `429` with a
  `Retry-After` header.
- Signing in on another device issues a second token without revoking the first;
  signing out revokes only the token used for that request.

### Error responses

| Status | Meaning | Example |
|---|---|---|
| `401` | Missing, invalid, or revoked token | `{ "message": "Unauthenticated." }` |
| `404` | Request not found or belongs to another user | `{ "message": "Not found." }` |
| `422` | Validation or credential failure | `{ "message": "...", "errors": { "subject": ["..."] } }` |
| `429` | Too many failed login attempts | `{ "message": "Too many login attempts. Please try again in 60 seconds." }` |

### Try it with curl

```bash
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@northgate.test","password":"Demo1234!"}'
```

Use the returned token:

```bash
curl http://127.0.0.1:8000/api/requests \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Create, resolve, edit, and delete a request:

```bash
curl -X POST http://127.0.0.1:8000/api/requests \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"subject":"Enable two-factor authentication","details":"Use my authenticator app."}'

curl -X PATCH http://127.0.0.1:8000/api/requests/1 \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'

curl -X PATCH http://127.0.0.1:8000/api/requests/1 \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"subject":"Updated subject","details":"Updated details"}'

curl -X DELETE http://127.0.0.1:8000/api/requests/1 \
  -H "Accept: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Verification

- **Backend:** `php artisan migrate:fresh --seed` succeeds; all 9 API routes are
  registered; `php artisan test` passes **20 tests (101 assertions)** covering
  auth, throttling, session/token behavior, requests CRUD, validation, and
  ownership isolation.
- **Frontend:** `npm run build` and `npm run lint` pass; login/dashboard/security
  work against the live API.
- **Mobile:** `npx expo lint`, `npx tsc --noEmit`, and
  `npx expo export --platform android` pass.
- **Networking smoke tests:** login, `/api/user`, `/api/logout`, and `/api/requests`
  were exercised through the Expo tunnel `/api` proxy; unauthenticated requests
  return `401`; the Android bundle is served through the tunnel with `200`.
- **Physical-device checklist:** scan the current tunnel QR in Expo Go, tap
  **Use demo** (or register), confirm the 3 seeded requests load, create a request
  (and see validation errors for an empty subject), open its details, edit it,
  mark it resolved/reopened, filter **All / Open / Resolved**, pull to refresh,
  delete it with confirmation, sign out, and confirm the session persists across
  an app reload.
