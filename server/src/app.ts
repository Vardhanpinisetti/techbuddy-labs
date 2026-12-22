import express, {
  type RequestHandler,
  type ErrorRequestHandler,
  type Response,
} from "express";
import session from "express-session";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import { csrfSync } from "csrf-sync";
import argon2 from "argon2";
import { randomBytes, createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import { z } from "zod";
import { sessionOptions } from "./sessions.ts";
import type { Config } from "./config.ts";
import { hash } from "./db.ts";

const login = z.strictObject({
  email: z.string().trim().max(254).toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(128),
});
const patch = z.strictObject({
  status: z.enum(["Planned", "Active", "Complete"]),
});
const id = z
  .string()
  .regex(/^[1-9]\d{0,14}$/)
  .transform(Number);
const errors: Record<number, string> = {
  400: "Invalid request",
  401: "Authentication required",
  403: "Forbidden",
  404: "Resource unavailable",
  413: "Request too large",
  429: "Too many requests",
  500: "Service unavailable",
};
function fail(res: Response, status: number, message = errors[status]) {
  if ([401, 403, 429, 500].includes(status))
    console.warn("API request rejected", status);
  res.status(status).json({ error: message });
}
const limit = (max: number, account = false) =>
  rateLimit({
    windowMs: 900000,
    limit: max,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    ...(account
      ? { keyGenerator: (_req, res) => res.locals.credentials.email }
      : {}),
    handler: (_req, res) => fail(res, 429),
  });
function validate(schema: z.ZodType, key: string): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) return fail(res, 400);
    res.locals[key] = result.data;
    next();
  };
}
export async function createApp(db: DatabaseSync, cfg: Config) {
  const app = express();
  const production = cfg.NODE_ENV === "production";
  const root = resolve("../connected-dist");
  const scripts = ["'self'"];
  if (production) {
    // Trust only the exact built theme bootstrap, never arbitrary inline script.
    const html = readFileSync(resolve(root, "index.html"), "utf8");
    const bootstrap = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
    if (!bootstrap) throw new Error("Missing theme initializer");
    scripts.push(
      "'sha256-" +
        createHash("sha256")
          .update(bootstrap.replaceAll("\r\n", "\n"))
          .digest("base64") +
        "'",
    );
  }
  app.disable("etag");
  app.use(
    helmet({
      strictTransportSecurity: production
        ? { maxAge: 31536000, includeSubDomains: false }
        : false,
      frameguard: { action: "deny" },
      contentSecurityPolicy: {
        directives: {
          scriptSrc: scripts,
          styleSrc: ["'self'", "'unsafe-inline'"],
          fontSrc: ["'self'", "data:"],
          imgSrc: ["'self'", "data:"],
          connectSrc: ["'self'"],
          frameAncestors: ["'none'"],
          upgradeInsecureRequests: production ? [] : null,
        },
      },
    }),
  );
  const api = express.Router();
  app.use("/api", api);
  const options = sessionOptions(db, cfg);
  const csrf = csrfSync({
    getTokenFromRequest: (req) => req.get("x-csrf-token"),
  });
  const dummy = await hash(randomBytes(32).toString("hex"));
  api.use(
    (req, res, next) => {
      res.set("Cache-Control", "no-store");
      if (production && !req.secure) return fail(res, 403);
      if (Object.keys(req.query).length) return fail(res, 400);
      if (!["GET", "HEAD"].includes(req.method)) {
        if (req.get("origin") !== cfg.APP_ORIGIN) return fail(res, 403);
        if (!req.is("application/json")) return fail(res, 400);
      }
      next();
    },
    limit(300),
    express.json({ limit: "8kb", inflate: false }),
    session(options),
  );
  api.get("/health", (_req, res) => {
    res.json({ ok: true });
  });
  api.get("/auth/csrf", (req, res) => {
    res.json({ token: csrf.generateToken(req) });
  });
  const protect: RequestHandler = (req, res, next) => {
    if (!csrf.isRequestValid(req)) return fail(res, 403);
    next();
  };
  function profile(userId: number) {
    const user = db
      .prepare(
        "SELECT id,email FROM users WHERE id=? AND account_status='active'",
      )
      .get(userId);
    if (!user) return;
    const memberships = db
      .prepare(
        "SELECT t.id,t.name,m.role FROM memberships m JOIN tenants t ON t.id=m.tenant_id WHERE m.user_id=?",
      )
      .all(userId);
    return { ...user, memberships };
  }
  const authenticate: RequestHandler = (req, res, next) => {
    const { userId, started } = req.session;
    if (
      !userId ||
      !started ||
      Date.now() - started >= cfg.ABSOLUTE_SECONDS * 1000
    )
      return fail(res, 401);
    const user = profile(userId);
    if (!user) return fail(res, 401);
    res.locals.user = {
      ...user,
      expiresAt: Math.min(
        started + cfg.ABSOLUTE_SECONDS * 1000,
        Date.now() + cfg.IDLE_SECONDS * 1000,
      ),
    };
    next();
  };
  api.post(
    "/auth/login",
    limit(25),
    protect,
    validate(login, "credentials"),
    limit(6, true),
    async (req, res) => {
      const { email, password } = res.locals.credentials;
      const row = db
        .prepare(
          "SELECT id,password_hash,account_status FROM users WHERE email=?",
        )
        .get(email);
      const valid = await argon2.verify(
        String(row?.password_hash ?? dummy),
        password,
      );
      if (!valid || row?.account_status !== "active")
        return fail(res, 401, "Invalid email or password");
      const userId = Number(row.id);
      await new Promise<void>((ok, no) =>
        req.session.regenerate((err) => (err ? no(err) : ok())),
      );
      req.session.userId = userId;
      req.session.started = Date.now();
      csrf.generateToken(req, true);
      await new Promise<void>((ok, no) =>
        req.session.save((err) => (err ? no(err) : ok())),
      );
      res.json(profile(userId));
    },
  );
  api.get("/auth/me", authenticate, (_req, res) => {
    res.json(res.locals.user);
  });
  api.post(
    "/auth/logout",
    authenticate,
    protect,
    validate(z.strictObject({}), "logout"),
    (req, res, next) => {
      req.session.destroy((err) => {
        if (err) return next(err);
        res.clearCookie(options.name, {
          path: "/",
          httpOnly: true,
          sameSite: "lax",
          secure: production,
        });
        res.sendStatus(204);
      });
    },
  );
  function authorize(action: "read" | "edit"): RequestHandler {
    return (req, res, next) => {
      const tenant = id.safeParse(req.params.tenantId);
      const project =
        req.params.projectId === undefined
          ? undefined
          : id.safeParse(req.params.projectId);
      if (!tenant.success || project?.success === false) return fail(res, 400);
      const membership = db
        .prepare("SELECT role FROM memberships WHERE tenant_id=? AND user_id=?")
        .get(tenant.data, req.session.userId!);
      if (!membership || !["ADMIN", "MEMBER"].includes(String(membership.role)))
        return fail(res, 404);
      res.locals.tenant = tenant.data;
      if (project) {
        const item = db
          .prepare(
            "SELECT id,name,description,status FROM projects WHERE tenant_id=? AND id=?",
          )
          .get(tenant.data, project.data);
        if (!item) return fail(res, 404);
        res.locals.item = item;
      }
      if (action === "edit" && membership.role !== "ADMIN")
        return fail(res, 403);
      next();
    };
  }
  const list = "/tenants/:tenantId/projects";
  const item = list + "/:projectId";
  api.get(list, authenticate, authorize("read"), (_req, res) => {
    res.json(
      db
        .prepare(
          "SELECT id,name,description,status FROM projects WHERE tenant_id=? ORDER BY id",
        )
        .all(res.locals.tenant),
    );
  });
  api.get(item, authenticate, authorize("read"), (_req, res) => {
    res.json(res.locals.item);
  });
  api.patch(
    item,
    authenticate,
    protect,
    authorize("edit"),
    validate(patch, "patch"),
    (_req, res) => {
      const updated = db
        .prepare(
          "UPDATE projects SET status=? WHERE tenant_id=? AND id=? RETURNING id,name,description,status",
        )
        .get(res.locals.patch.status, res.locals.tenant, res.locals.item.id);
      if (!updated) return fail(res, 404);
      res.json(updated);
    },
  );
  api.use((_req, res) => fail(res, 404));
  if (production) {
    app.use(express.static(root, { index: false }));
    app.get(/.*/, (_req, res) => {
      res.sendFile(resolve(root, "index.html"));
    });
  }
  const handle: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err);
    fail(
      res,
      err.status === 413
        ? 413
        : err.status >= 400 && err.status < 500
          ? 400
          : 500,
    );
  };
  app.use(handle);
  return app;
}
