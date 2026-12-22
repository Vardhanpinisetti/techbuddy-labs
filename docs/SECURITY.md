# Security demo · TechBuddy Labs

This is a local assessment for fictional businesses. Use synthetic details only. The [baseline review](SECURITY-BASELINE.md) describes the static application before Step 8. No public deployment is required.

## Run locally

Use Node 24.14+ on the 24.x line and npm. Tested on Node 24.19.0, npm 11.17 and Windows. Run these commands in the repository root on a fresh checkout.

```sh
npm ci
npm --prefix server ci
npm --prefix server run init
npm --prefix server run migrate
npm --prefix server run seed
npm run demo
```

On Windows, use npm.cmd if PowerShell blocks npm.ps1. Init creates server/.env once and refuses to overwrite it. Skip init if it already exists. Migrate uses SQLite user_version 1 and is repeatable. Seed also runs the migration and refuses to replace existing tenants. Use a trusted interactive terminal and enter four different password-manager-generated demo passwords of 16–128 characters at the hidden prompts. Keep them only in your password manager. Do not pass passwords on the command line. Seeding runs in one transaction. To start over without erasing anything, set DATABASE_PATH to a fresh private filename, migrate, seed and restart.

| Business | Administrator | Read-only member |
| --- | --- | --- |
| Demo Business A | admin-a@example.test | member-a@example.test |
| Demo Business B | admin-b@example.test | member-b@example.test |

Open [connected login](http://127.0.0.1:5173/login) using exactly this origin. Log in as an administrator, change one of the two project statuses and refresh. Log out, then sign in as a member to inspect the read-only experience. The second business has separate projects. Stop with Ctrl+C. The connected screen lives at /security-demo and uses the existing authentication layout.

For separate terminals run `npm --prefix server run dev` first and `npm run dev:connected` second. The combined launcher expects the example development origin and ports. If changing them, also adjust the Vite proxy target and frontend port. Use `npm run dev` for the independent static prototype. Login is simulated there. Signup, recovery, contact and careers always simulate submissions. Academy keeps its existing local progress. A connected API failure never signs the user in locally.

## Architecture

```text
Static build → dist → GitHub Pages /techbuddy-labs/ → simulations only

Connected browser → same-origin /api
  development   → Vite 127.0.0.1:5173 → loopback Express 4174
  HTTPS test    → Node HTTPS → Express + connected-dist
                                   │
                Helmet, limits, origin, JSON, session, CSRF
                                   │
                  identity → membership → permission
                                   │
           node:sqlite → users, tenants, memberships, projects, sessions
```

server/src/app.ts exports a listener-independent Express factory. index.ts owns the listener, config.ts validates the environment, db.ts owns migrations and seed logic, sessions.ts adapts express-session to Node SQLite. The database has foreign keys, uniqueness constraints, status and role checks, tenant indexes and an expiry index. The connected route is conditional at build time. Browser navigation provides no authority.

## HTTP contract

See the [endpoint examples and response shapes](API.md) and [session and authorization diagrams](ARCHITECTURE.md). The server checks membership independently of the first membership chosen by the UI.

All paths below start with /api. No endpoint accepts query parameters. Writes require application/json, the exact configured Origin and X-CSRF-Token. Fetch the token from /auth/csrf with the same cookie before each write. Never put it in a URL. Authentication and API responses carry Cache-Control no-store.

| Method and path | Access and result |
| --- | --- |
| GET /health | Public liveness only |
| GET /auth/csrf | Public, establishes a session and returns its synchronizer token |
| POST /auth/login | Email and password only. Returns id, email and memberships after rotation |
| GET /auth/me | Active session profile plus expiresAt in epoch milliseconds |
| POST /auth/logout | Active session, empty JSON object, 204 on destruction |
| GET /tenants/:tenantId/projects | Member or admin in that tenant. Scoped project list |
| GET /tenants/:tenantId/projects/:projectId | Member or admin. Scoped project detail |
| PATCH /tenants/:tenantId/projects/:projectId | Admin only. Accepts exactly status equal to Planned, Active or Complete and returns updated project |

The only successful write that changes project data is a status update. Example JSON is `{"status":"Complete"}`. Success returns 200 unless documented above. No resource creation endpoint is exposed. Errors return a single error string. Statuses include 400 for invalid input, 401 for authentication, 403 for denied writes or request protection failure, 404 for unavailable resources, 413 for oversized JSON, 429 for limits and 500 for unexpected failures. Rejection logs use status codes only. Avoid enabling HTTP or session debug traces.

## Authentication and session lifecycle

The API trims and lowercases email, validates length and syntax, and preserves password characters. It verifies Argon2id using the argon2 package with 19 MiB memory, two iterations and one lane per the [OWASP password storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html). Unknown users undergo dummy verification. Unknown, inactive and wrong-password attempts receive the same credential error. This reduces account disclosure without promising identical timing.

express-session signs an opaque identifier. SQLite holds session data, including the CSRF token and authenticated user ID. Successful login regenerates the session and token before returning. Each protected request reloads the active account and memberships. The store refuses expired rows, refreshes idle expiry on activity up to the absolute limit and prunes expired rows on subsequent writes. Logout destroys the row and clears the cookie. A browser timer hides stale content, but the server decides validity. Remember Me is disabled in connected mode. See [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).

The development cookie techbuddy.dev is HttpOnly, SameSite=Lax, host-only and scoped to /. Production uses __Host-techbuddy with Secure, HttpOnly, SameSite=Lax, no Domain and Path=/. Never share the development loopback host with untrusted applications. Cookies do not isolate ports. No session identifiers or passwords go into Web Storage.

## Authorization and tenant boundaries

The authenticated user ID and current membership row determine access on each request. Only ADMIN and MEMBER can read. Only ADMIN can update status. The URL selects a requested tenant, never a permission grant. Collection queries require tenant ID. Detail reads and updates require both IDs. Missing membership and mismatched or absent resources yield the same 404. A member trying to modify a visible project receives 403. Client role or tenant fields cannot replace stored assignments. See [OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).

## Request and output controls

- Zod strict objects reject additional keys, invalid email, unrecognized status, invalid lengths and nonpositive or oversized decimal IDs. The parser limits JSON to 8 KiB, disables compressed request inflation and reports malformed input generically. SQL uses bound values. The UI uses React text nodes and fixed routes with numeric IDs. No raw user HTML is rendered. See [OWASP injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) and [XSS prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html).
- csrf-sync binds the header token to the server session. Login, logout and PATCH also check Origin. CORS is not enabled. See [OWASP CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).
- Each 15-minute window allows 300 API requests per IP, 25 login requests per IP and six validated login attempts per normalized email, including successes. Restarting the single process resets counters. Vite concentrates development traffic on loopback.
- Helmet applies no-referrer, nosniff, frame denial and production HSTS. The HTTPS build trusts same-origin scripts plus a SHA-256 hash of the exact trusted Vite theme initializer. Keep build output immutable. Inline styles support Motion and the existing theme. Fonts and images allow self and data for bundled assets. Scripts do not allow inline execution in general or eval. The dev frontend and GitHub Pages use their own servers. Express headers apply only to responses it serves.

## Configuration and deployment boundary

server/.env.example documents the settings. Init generates SESSION_SECRET with 48 random bytes encoded as hex. Keep the environment file, SQLite file, journals, TLS private key and backups private. Restrict access with OS permissions. No secret belongs in public/, VITE_ variables, build output, screenshots or Git. Rotate a compromised signing secret and invalidate session records. Use a secret manager outside this assessment.

Development defaults are NODE_ENV=development, PORT=4174, APP_ORIGIN=http://127.0.0.1:5173, DATABASE_PATH=data/demo.sqlite relative to server/, IDLE_SECONDS=1800 and ABSOLUTE_SECONDS=28800. Timeouts are positive seconds up to one day, idle no greater than absolute. Production requires NODE_ENV=production, a matching HTTPS APP_ORIGIN and PORT, and readable TLS_KEY and TLS_CERT paths. Run `npm run build:connected`, then `npm --prefix server start`. Use a valid local certificate for that host. The listener binds only to loopback and serves the connected frontend and API together. Do not use Vite preview as the authenticated server. Do not publish the database or connected build to Pages.

The existing static build remains `npm run build -- --base=/techbuddy-labs/` followed by `node scripts/pages.mjs`. Only dist is the Pages artifact. The static /security-demo route resolves to the branded 404.

## Verification and evidence

The table below records Step 8. The [later QA run](QA-REPORT.md) covered 37 frontend tests, the five integration groups and all four synthetic account types. The test fixture exercises authorization without using the developer’s seeded database.

Run from the repository root with Chrome installed. The server tests use a fresh isolated in-memory SQLite database for each group and random per-account passwords. They never load the local seed passwords or contact the live website. The connected browser script starts an ephemeral API and a dedicated Vite proxy on 127.0.0.1:5380. The existing static Playwright config uses port 5180. Use a clean port for each server.

```sh
npm run lint
npx --no-install eslint server/src server/tests scripts/demo.mjs
npm --prefix server test
npm run test:connected
npm run build:connected
npm run build -- --base=/techbuddy-labs/
node scripts/pages.mjs
npm test
npm audit
npm --prefix server audit
git diff --check
```

The original static specs write screenshot artifacts relative to their working directory. This review ran their Playwright CLI from an ignored local directory to protect the README gallery. Connected captures go to step8.local/gallery/index.html. The browser test hides the account line during capture. Only use synthetic data. Keep traces, network captures and test artifacts private.

| Check | Local observations |
| --- | --- |
| Backend integration | Five groups passed. Covered regeneration, invalid credentials, inactive users, idle and absolute deadlines, logout, cookie replay rejection, CSRF, origin, request size and shape, invalid values, failure messages, IP and account throttles, permissions and cross-tenant denial in both directions. |
| Connected Chrome | Admin status update persisted across reload. Member view was read-only. Anonymous and expired requests disclosed no projects. Logout and API interruption produced safe feedback. Twelve screenshots include both themes and narrow viewports. |
| Static Chrome | 33 original cases passed in the first run. A repeat timed out on Services mobile navigation. Two isolated repeats passed. The test now also waits for the lazy Services title and hero before measuring. No application navigation logic changed. The final full run passed all 33 cases in two minutes. |
| GitHub Pages simulation | Local static server, project base path, both themes, 40 direct loads and reloads including real 404 responses for the connected route and a nested unknown route. Cross-page contact anchors worked. |
| HTTPS | Built connected app and compiled Express factory on loopback with a temporary self-signed certificate. Test browser accepted the local test certificate. Verified headers, secure host-only cookie, login, refresh, logout and public/auth navigation. The first CSP check blocked a bundled font. A font-only directive adjustment resolved it. Public trust chains and remote hosting were not tested. |
| Tooling | Frontend and server TypeScript builds, ESLint and Git whitespace checks passed. Both lockfile audits reported zero known vulnerabilities at review time. This is a point-in-time registry result. |

## Limits and production follow-up

This assessment targets one loopback process and a small SQLite file. The SQLite adapter implements the express-session store interface locally. Session data and hashes require database file protection. Expired rows are rejected immediately but physical pruning is opportunistic. This is not a shared store or a hardened hosted service. The UI uses the first membership of each seeded user. It does not implement an organization switcher or instant cross-tab sign-out notifications. Authorization always runs on API requests. A stale tab may show already loaded content until refresh or timeout.

The application does not offer public registration, MFA, recovery, email delivery, password changes or account administration. Numeric rate limits are demo settings and can inconvenience users behind a shared address. The connection model does not trust forwarded IP headers. The assessment did not include load testing, external penetration testing, independent source review or real-user data. No OWASP certification or production readiness is claimed.

For a hosted SaaS system, evaluate PostgreSQL with enforced row-level tenant policies, least-privileged database roles, transactional updates and concurrency controls. Use managed shared session storage, revocation across devices, distributed rate limiting, MFA, monitored redacted audit events, alerting, tested encrypted backups and key rotation. Review proxy boundaries, CSP reports, dependency updates and data retention before any deployment. See the [OWASP REST security guidance](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html).
