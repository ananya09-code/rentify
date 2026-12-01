# API

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Auth

Better Auth handles email/password sessions at `/api/auth/*` (sign-up: `POST /api/auth/sign-up/email`, sign-in: `POST /api/auth/sign-in/email`, sign-out: `POST /api/auth/sign-out`). `GET /api/me` returns the current user or 401.

Required environment variables in `.env`:

- `DATABASE_URL`
- `BETTER_AUTH_SECRET` (generate with `pnpm exec auth secret`)
- `BETTER_AUTH_URL` (e.g. `http://localhost:3000`)
- `WEB_URL` (allowed CORS origin, e.g. `http://localhost:5173`)

After changing auth config, regenerate the Drizzle schema with `pnpm auth:generate` and apply migrations with `pnpm db:migrate`.
