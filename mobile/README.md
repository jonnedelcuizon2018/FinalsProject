# Northgate Mobile — Requests

Expo SDK 58 / React Native app for the Northgate finals project. It uses the same
Laravel Sanctum API and accounts as the Northgate web portal, with a
Northgate-themed mobile interface.

## Features

- Sign in and registration with persistent session via `expo-secure-store`
- Automatic sign-out when the API rejects the stored token (`401`)
- Stack navigation with protected routes, plus bottom tabs for **Requests** and **Profile**
- Requests list with **All / Open / Resolved** filters
- Pull-to-refresh and reload-on-focus
- Request details with subject, details, and owner-only access
- Create request, mark resolved/reopen, edit subject/details, and delete with confirmation
- Loading indicators and Laravel validation errors shown on screen

## Works on any phone — no LAN address to edit

You do **not** need to put your computer's IP address in `.env` or change anything
when switching to a new phone. The app works out the API address from the Expo
dev-server URL that delivered the app (`Constants.expoConfig.hostUri`) and sends
API calls to `<that same origin>/api/...`. The dev-server API route in
`src/app/api/[...path]+api.ts` forwards those requests to Laravel on the
computer (`http://127.0.0.1:8000`).

Start the Laravel API first (from `backend/`):

```powershell
php artisan serve --host=0.0.0.0 --port=8000
```

Then, from `mobile/`:

```powershell
npm install
npm start
```

`npm start` runs `expo start --tunnel --clear`. Scan the QR code shown in the
terminal with **Expo Go** (SDK 58) on **any phone with internet** — same Wi-Fi,
another Wi-Fi, or mobile data. Only the Expo tunnel address is needed; the API
travels through the same tunnel to Laravel. The tunnel URL changes whenever Expo
restarts, so always scan the current QR code.

**First time on a computer:** Expo's default tunnel provider requires a (free)
Expo account login to create the signed tunnel URL. Run this once before
`npm start`:

```powershell
npx expo login
```

If you see `Couldn't create a signed tunnel URL for this project. You're not
logged in to your Expo account`, either run `npx expo login` (create an account
at https://expo.dev/signup) or use `npm run start:lan` on the same Wi-Fi.

### Same Wi-Fi only (faster, optional)

```powershell
npm run start:lan
```

This starts Expo without a tunnel. Any phone on the same Wi-Fi scans the QR code
and the app automatically uses the computer's current LAN IP (whatever it is)
through the same `/api` proxy. No `.env` edits or port-8000 firewall rule are
needed; if the network blocks device-to-computer connections, use `npm start`.

### Optional override

`.env` is only needed to point the app at a deployed backend or production build:

```env
EXPO_PUBLIC_API_URL=https://your-northgate-api.example.com
```

Leave it unset for local Expo Go development.

## Demo account

- **Email:** `demo@northgate.test`
- **Password:** `Demo1234!`

The login screen also includes a **Use demo** shortcut.

## QR helper page

`dist/expo-go-qr.html` (with `dist/expo-go-qr.png`) shows a scannable QR for the
tunnel session started for this demo. It is regenerated for the current session
because Expo tunnel URLs rotate on restart:

```powershell
npx --yes qrcode -o "dist\expo-go-qr.png" -w 640 "exps://<current-tunnel-host>.on.expo.app"
```

The authoritative QR is always the one printed by `npm start` in the terminal.

## Troubleshooting

- **"The Northgate API is not running"** — start Laravel on the computer
  (`php artisan serve --host=0.0.0.0 --port=8000` in `backend/`).
- **Expo Go cannot open the tunnel link** — check the PC has internet, then stop
  Expo and run `npm start` again to get a fresh QR code.
- **`Couldn't create a signed tunnel URL ... You're not logged in`** — run
  `npx expo login` once on that computer (free Expo account), then `npm start`;
  or use `npm run start:lan` when the phone and PC are on the same Wi-Fi.
- **Phone on the same Wi-Fi cannot open the LAN link** — use `npm start`
  (tunnel), which does not depend on local network or firewall rules.
- **`Cannot find module 'metro/src/lib/TerminalReporter'`** — a broken or partial
  `node_modules`. Delete it and install from the lockfile:

  ```powershell
  Remove-Item -Recurse -Force node_modules
  npm ci
  npm start
  ```

  If it still happens, confirm `git log -1 --oneline` matches the latest commit,
  run `git checkout -- .` to discard any local lockfile changes, and repeat.

## Requests API used by the app

Paths are relative to the Expo origin in dev (proxied to Laravel) or to
`EXPO_PUBLIC_API_URL` if configured.

| Method | Route | Payload | Returns |
|---|---|---|---|
| GET | `/api/requests` | — | `requests` (newest first) |
| POST | `/api/requests` | `subject`, `details` (optional) | `request` (201, status `open`) |
| GET | `/api/requests/{id}` | — | `request` |
| PATCH | `/api/requests/{id}` | any of `subject`, `details`, `status` (`open`/`resolved`) | `request` |
| DELETE | `/api/requests/{id}` | — | `message` |

Send `Accept: application/json` and `Authorization: Bearer <token>` on protected
routes. See the root `README.md` for the full API, auth endpoints, and error
reference.
