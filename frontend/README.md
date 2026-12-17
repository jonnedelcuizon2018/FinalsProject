# Northgate Frontend

React 19 + Vite client for the Northgate authentication activity. It is a
completely separate project from the Laravel API.

## Setup

```powershell
npm install
npm run dev
```

Open **http://localhost:5173**.

The Laravel API must be running at **http://127.0.0.1:8000**. Vite proxies
requests from `/api` to the backend during development and preview.

## Demo account

- **Email:** `demo@northgate.test`
- **Password:** `Demo1234!`

You can also click **Use demo** on the login screen.

## Architecture

```
src/
├── components/
│   ├── AppLayout.jsx      # Protected app shell and navigation
│   ├── AuthLayout.jsx     # Login/register split layout
│   ├── Brand.jsx
│   ├── FormField.jsx      # Label, icon, error, and password visibility
│   ├── Icons.jsx
│   ├── RouteGuards.jsx    # Guest-only and protected routes
│   └── ScreenLoader.jsx
├── context/
│   ├── AuthContext.js     # Auth context and useAuth hook
│   └── AuthProvider.jsx   # Session bootstrap, login, register, logout
├── lib/
│   ├── api.js             # Fetch client and API error handling
│   ├── formErrors.js
│   └── format.js
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   └── SecurityPage.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Routes

| Path | Access | Page |
| --- | --- | --- |
| `/login` | Guests only | Sign in |
| `/register` | Guests only | Create account |
| `/dashboard` | Authenticated | Protected account overview |
| `/security` | Authenticated | Protected session details |

Auth tokens are stored under `northgate.auth.token` in `localStorage`. On load,
the provider validates the token with `GET /api/user`. A failed validation
clears the session. Signing out calls `POST /api/logout` before clearing state.

## Scripts

```powershell
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run oxlint
```

## Optional direct API URL

The Vite proxy is the default and requires no configuration. To call a different
API origin directly, create `.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

If using a different origin, update `CORS_ALLOWED_ORIGINS` in the backend `.env`.
