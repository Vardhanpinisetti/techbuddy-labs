# Connected API reference

These are the eight application endpoints in [app.ts](../server/src/app.ts). Use the [local setup](SECURITY.md#run-locally). The Vite origin is `http://127.0.0.1:5173`. GitHub Pages has no API. Examples show synthetic JSON and omitted secrets. IDs illustrate a fresh seed.

## Shared request rules

- Use same-origin requests with cookies. GET examples take no body. No query parameters are accepted. Every API response sets `Cache-Control: no-store`.
- Before each POST or PATCH, GET the token using the same cookie. Send the returned value in `X-CSRF-Token`, with `Content-Type: application/json` and the exact configured browser Origin. JSON is limited to 8 KiB. Compressed bodies and extra fields are rejected.
- The rolling HttpOnly, SameSite=Lax cookie has path `/` and no Domain. Development uses `techbuddy.dev`. Production requires HTTPS and uses Secure `__Host-techbuddy`. SQLite holds the session. Login replaces the session ID and token. Default idle and absolute limits are 30 minutes and eight hours.
- Per 15 minutes, process-local limits are 300 API requests per IP, 25 login requests per IP and six validated attempts per normalized email, including successes.
- Each endpoint below inherits possible 400 (invalid request), 403 (transport or write protection), 413 (oversized JSON), 429 (limit) and 500 (service failure). Unknown API paths return 404 after common checks. Example error body is `{"error":"Resource unavailable"}`. No database diagnostics are part of the contract.

## GET /api/health

Public liveness check with no parameters or role requirement. `GET /api/health` returns 200 and `{"ok":true}`. It does not run a database readiness probe.

## GET /api/auth/csrf

Public session bootstrap with no parameters or role requirement. `GET /api/auth/csrf` returns 200 and `{"token":"<session-token>"}`. Retain the cookie in the browser and keep the token out of URLs and logs.

## POST /api/auth/login

No prior identity or role required. The anonymous session and token are required. Email is trimmed, lowercased, limited to 254 characters and validated as an email. Password accepts 1–128 characters without trimming. Only these two keys are allowed.

```http
POST /api/auth/login HTTP/1.1
Origin: http://127.0.0.1:5173
Content-Type: application/json
X-CSRF-Token: <session-token>

{"email":"admin-a@example.test","password":"<local-input>"}
```

The browser supplies the cookie, omitted above. Argon2id verification and an active account are required. A successful 200 returns the following profile.

```json
{"id":1,"email":"admin-a@example.test","memberships":[{"id":1,"name":"Demo Business A","role":"ADMIN"}]}
```

Unknown, inactive or incorrect credentials return 401 with `{"error":"Invalid email or password"}`. Refresh the token before another write.

## GET /api/auth/me

Active session, any role. No parameters. `GET /api/auth/me` returns 200 with the current profile and the earlier of the projected idle and absolute deadlines in Unix milliseconds. A missing, inactive or expired identity returns 401.

```json
{"id":1,"email":"admin-a@example.test","memberships":[{"id":1,"name":"Demo Business A","role":"ADMIN"}],"expiresAt":1800000000000}
```

## POST /api/auth/logout

Active session, any role. Send `POST /api/auth/logout` with the write headers and exactly `{}`. Success destroys the row, clears the cookie and returns 204 with no body. Missing or expired authentication returns 401. An invalid token on an active session returns 403.

## Project access

Every project request requires an active user (401 otherwise). Each path ID must contain 1–15 decimal digits beginning with 1–9 (400 otherwise). The server resolves membership from the session user and tenant. Missing membership, an absent project and a project outside the selected tenant return the same 404. Supply neither role nor tenant in a JSON body.

### GET /api/tenants/:tenantId/projects

ADMIN or MEMBER in the requested tenant. `GET /api/tenants/1/projects` returns 200 with an array ordered by project ID, possibly empty.

```json
[
  {"id":1,"name":"A · Design system","description":"Review accessible components and color contrast.","status":"Active"},
  {"id":2,"name":"A · Release checklist","description":"Plan the next round of interface testing.","status":"Planned"}
]
```

### GET /api/tenants/:tenantId/projects/:projectId

ADMIN or MEMBER. `GET /api/tenants/1/projects/1` returns 200 for the matching tenant and project pair.

```json
{"id":1,"name":"A · Design system","description":"Review accessible components and color contrast.","status":"Active"}
```

### PATCH /api/tenants/:tenantId/projects/:projectId

ADMIN only. A member editing a visible project receives 403. Send `PATCH /api/tenants/1/projects/1` with the write headers and `{"status":"Complete"}`. The only accepted field is status, exactly `Planned`, `Active` or `Complete`. Invalid input returns 400 after authorization. The update repeats both IDs and returns 200 with the updated row.

```json
{"id":1,"name":"A · Design system","description":"Review accessible components and color contrast.","status":"Complete"}
```

See [integration tests](../server/tests/api.ts) for isolated success and denial cases.
