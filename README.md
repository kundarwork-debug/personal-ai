# NOVA

NOVA is a private personal assistant workspace.

## Stack
- React 18
- Vite
- Lucide icons
- Cloudflare Worker for the access gate and private static asset delivery
- Supabase Auth for Google sign-in

## Local development
```bash
cp .dev.vars.example .dev.vars
# Edit .dev.vars with your local Supabase values and allowed email(s)
npm install
npm run dev
```

## Tests and production build
```bash
npm test
npm run build
npm run preview
```

GitHub Actions runs the access-gate tests and production build for pushes to `main`, feature branches, and pull requests.

## Private deployment and access control

NOVA must be deployed behind the Cloudflare Worker in `worker.js`. Do not publish the `dist/` assets through a separate public static-hosting route (for example, GitHub Pages) because that would bypass the Worker access gate.

Configure these variables on the Cloudflare Worker:

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL used by Supabase Auth |
| `SUPABASE_ANON_KEY` | Supabase publishable/anon key used by the browser sign-in flow |
| `NOVA_ALLOWED_EMAILS` | Comma-separated list of Google account email addresses allowed to access NOVA |

The Worker fails closed when any required authentication variable is missing or the allowlist is empty. Email matching is case-insensitive and whitespace around entries is ignored. Keep the allowlist in Worker configuration, not in committed frontend or Worker source code.

In the Supabase dashboard, enable Google as an Auth provider and configure the OAuth redirect URL to the NOVA origin followed by `/auth/callback`. Also configure the Google OAuth client credentials in Supabase; never commit those credentials.

The `/health` endpoint reports whether required authentication configuration is present, but it does not expose the allowlist or credentials.

Never commit OAuth client secrets, session secrets, or APML service credentials. The Supabase anon key is intended for browser use; access control is enforced by the Worker after validating the Supabase user and checking the Worker-side allowlist.
