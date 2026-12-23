# TechBuddy Labs architecture

The same React tree supports two builds. Only the connected build includes the protected screen. The API independently decides which data a request may read or change.

## 1. Application boundaries

```mermaid
flowchart LR
  Browser --> UI[React application]
  UI --> Local[Theme and Academy progress]
  UI --> Demo[Local form simulations]
  UI -->|Connected only| Client[Same-origin API client]
  Client --> Express[Express middleware]
  Express --> Auth[Account and project handlers]
  Express --> Store[Session adapter]
  Auth --> DB[(SQLite)]
  Store --> DB
```

The [API client](../src/auth/api.ts) sends same-origin cookies, refuses redirects and applies a ten-second timeout per fetch. An unavailable backend produces feedback on the connected screen. Static login cannot create a server session.

## 2. Routes and state

```mermaid
flowchart TB
  MotionConfig --> BrowserRouter
  BrowserRouter --> SiteLayout
  BrowserRouter --> AuthLayout
  SiteLayout --> Navbar
  SiteLayout --> PublicContent
  SiteLayout --> Footer
  PublicContent --> Home[Home and contact]
  PublicContent --> Pages[About / Services / Academy / Careers]
  PublicContent --> Information[Help and policy guides]
  PublicContent --> Dock[Lumi and WhatsApp portal]
  PublicContent --> NotFound
  AuthLayout --> AuthPage[Login / Signup / Forgot password]
  AuthLayout -->|Connected only| SecurityDemo
```

[main.tsx](../src/main.tsx) sets the router basename from Vite. Home loads eagerly. Suspense covers lazy pages and account screens. [SiteLayout](../src/components/layout/SiteLayout.tsx) keeps the inquiry draft in outlet context while navigating public pages. It updates titles, focuses headings or section targets after navigation and observes offscreen sections to limit motion. Shared [ocean sections](../src/components/OceanSections.tsx) and [identity controls](../src/Identity.tsx) keep branding and interaction consistent.

The initial HTML reads the theme before React mounts. The toggle updates the document theme and attempts to save the preference under `theme`. [Learning progress](../src/hooks/useLearningProgress.ts) uses `techbuddy.academy.v1`. It checks selected course and completed lesson IDs against the catalogue, discards duplicates and falls back to in-memory state if writes fail. These values never grant permissions.

The [guide registry](../src/data/information.ts) supplies public paths, page titles, footer destinations and local Lumi matches. One lazy page renders the guides. The [static entry generator](../scripts/pages.mjs) copies the app shell for direct requests under the Pages base. Offline status uses browser connectivity events. A React error boundary offers reload and Home after a render or lazy import failure. The connected client distinguishes rejected requests, expired sessions and unexpected server failures without displaying server details.

## 3. Authentication and session lifecycle

```mermaid
sequenceDiagram
  participant B as Browser
  participant A as Express
  participant S as SQLite
  B->>A: GET /api/auth/csrf
  A->>S: Save anonymous session
  A-->>B: Token and HttpOnly cookie
  B->>A: POST /api/auth/login with origin and token
  A->>S: Find account
  alt Active and verified
    A->>S: Regenerate session and save rotated token
    A-->>B: New cookie and profile
    B->>A: GET /api/auth/me
    A->>S: Check expiry, user and memberships
    A-->>B: Profile with expiresAt or 401
    B->>A: GET /api/auth/csrf
    A-->>B: Current token
    B->>A: POST /api/auth/logout with token
    A->>S: Destroy session
    A-->>B: Clear cookie and return 204
  else Invalid credentials
    A-->>B: Generic 401
  end
```

[Session storage](../server/src/sessions.ts) refreshes idle expiry up to the absolute deadline. Defaults are 30 minutes and eight hours. The UI uses the first membership and hides expired content. An expired record is rejected even before physical pruning.

## 4. Authorization decisions

```mermaid
flowchart TD
  R[Project request] --> A{Active session?}
  A -->|No| U[401]
  A -->|Yes| T{Valid path IDs?}
  T -->|No| Bad[400]
  T -->|Yes| M{Membership in this tenant?}
  M -->|No| Missing[404]
  M -->|Yes| Q{List or item?}
  Q -->|List| L[Read tenant projects]
  Q -->|Item| I{Project in tenant?}
  I -->|No| Missing
  I -->|Yes| E{Edit?}
  E -->|No| Read[Read project]
  E -->|Yes| Admin{ADMIN?}
  Admin -->|No| Denied[403]
  Admin -->|Yes| Update[Validate status and update scoped row]
```

The diagram isolates authorization. Writes also pass origin, content-type and CSRF checks. [Express handlers](../server/src/app.ts) use prepared statements and repeat both identifiers on updates. A prohibited edit of a visible item differs from an inaccessible item. Validation and exception handlers return short JSON messages. See [API examples](API.md).

## 5. SQLite schema

```mermaid
erDiagram
  users ||--o{ memberships : holds
  tenants ||--o{ memberships : grants
  tenants ||--o{ projects : owns
  users {
    INTEGER id PK
    TEXT email UK
    TEXT password_hash
    TEXT created_at
    TEXT account_status
  }
  tenants {
    INTEGER id PK
    TEXT name UK
    TEXT created_at
  }
  memberships {
    INTEGER user_id PK, FK
    INTEGER tenant_id PK, FK
    TEXT role
  }
  projects {
    INTEGER id PK
    INTEGER tenant_id FK
    TEXT name
    TEXT description
    TEXT status
  }
  sessions {
    TEXT sid PK
    TEXT data
    INTEGER expires
  }
```

The [version 1 migration](../server/src/db.ts) enables strict tables and indexes tenant membership, project lookup and expiry. Sessions stand alone because anonymous sessions also exist. Authenticated user IDs live inside serialized session data without a foreign key. The application rechecks account status on protected requests.

## 6. Build and delivery

```mermaid
flowchart LR
  Source --> Static[Vite with Pages base]
  Static --> Entries[dist plus route entries and 404.html]
  Entries --> Pages[GitHub Pages static hosting]
  Source --> Dev[Vite connected mode on 5173]
  Dev -->|Proxy /api| Loopback[Express on 4174]
  Source --> Build[Connected Vite build and server tsc]
  Build --> Local[Node HTTPS on loopback]
  Local --> Files[connected-dist]
  Local --> API[Express API]
```

The [workflow](../.github/workflows/pages.yml) runs on main pushes or manual dispatch. [Entry generation](../scripts/pages.mjs) copies HTML for seven named routes under the project base. Unknown static URLs receive the branded 404. The connected HTTPS server handles API requests first and serves the SPA entry for unmatched frontend GET requests. This diagram describes configured paths, not a new deployment.

## Proposed production evolution

For a hosted product I would start with a shared PostgreSQL schema, tenant policies and a restricted application role. Multiple API instances would use shared session storage and rate limits behind a trusted TLS boundary. I would isolate background job and cache keys by tenant, monitor per-tenant latency and denials, rehearse restores and consider dedicated databases for contractual isolation. These changes require separate implementation and load testing.
