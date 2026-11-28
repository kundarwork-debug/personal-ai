# NOVA

NOVA is a personal assistant workspace currently under development.

## Stack
- React 18
- Vite
- Lucide icons
- Cloudflare Worker for static asset delivery

## Local development
```bash
npm install
npm run dev
```

## Tests and production build
```bash
npm test
npm run build
npm run preview
```

GitHub Actions runs the Worker tests and production build for pushes to `main`, feature branches, and pull requests.

## Temporary public preview

Authentication is intentionally disabled while NOVA is being built. The Cloudflare Worker currently serves the app publicly and redirects old `/login` and `/auth/callback` URLs to the home page.

**Important:** anyone who knows the deployment URL can open the app during this phase. Do not add private information, personal records, secrets, or sensitive integrations until access control is restored. Before NOVA is ready for real personal use, reintroduce authentication and server-side authorization for any private data and APIs.

The `/health` endpoint reports the current access mode without exposing configuration.
