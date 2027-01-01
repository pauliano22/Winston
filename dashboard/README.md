Winston's operator dashboard — a Next.js app for managing per-project budgets against the [Winston proxy](../README.md), authenticated with [Clerk](https://clerk.com).

## Getting Started

Requires the Winston proxy running locally (see the [root README](../README.md#quick-start)) and the following environment variables:

- `WINSTON_API_URL` — base URL of the Winston proxy (server-side only; used by the dashboard's own `/api/admin/budgets` route handler, never exposed to the browser)
- `WINSTON_API_KEY` — proxy admin API key (server-side only, for the same reason)
- Clerk auth keys (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`)

The dashboard never calls the proxy directly from the browser — `/api/admin/budgets` runs on the Next.js server, verifies the signed-in Clerk session, and only then forwards the request upstream with the admin key. This keeps the admin key out of the client bundle and stops a client from claiming someone else's Clerk user ID.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
