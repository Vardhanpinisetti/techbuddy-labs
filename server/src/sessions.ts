import session, { type SessionData } from "express-session";
import type { DatabaseSync } from "node:sqlite";
import type { Config } from "./config.ts";
declare module "express-session" {
  interface SessionData {
    userId?: number;
    started?: number;
  }
}

// Persistence adapter only. express-session owns signing, IDs and regeneration.
class SQLiteStore extends session.Store {
  private db: DatabaseSync;
  private cfg: Config;
  constructor(db: DatabaseSync, cfg: Config) {
    super();
    this.db = db;
    this.cfg = cfg;
  }
  private expiry(data: SessionData) {
    const now = Date.now();
    return Math.min(
      now + 1000 * this.cfg.IDLE_SECONDS,
      (data.started ?? now) + 1000 * this.cfg.ABSOLUTE_SECONDS,
    );
  }
  get(sid: string, cb: (error: unknown, data?: SessionData) => void) {
    let data;
    try {
      const row = this.db
        .prepare("SELECT data FROM sessions WHERE sid=? AND expires>?")
        .get(sid, Date.now());
      if (row) data = JSON.parse(String(row.data));
    } catch (error) {
      return cb(error);
    }
    cb(null, data);
  }
  set(sid: string, data: SessionData, cb: (error?: unknown) => void) {
    try {
      this.db.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
      this.db
        .prepare("INSERT OR REPLACE INTO sessions VALUES (?,?,?)")
        .run(sid, JSON.stringify(data), this.expiry(data));
    } catch (error) {
      return cb(error);
    }
    cb();
  }
  touch(sid: string, data: SessionData, cb: (error?: unknown) => void) {
    try {
      this.db
        .prepare("UPDATE sessions SET expires=? WHERE sid=? AND expires>?")
        .run(this.expiry(data), sid, Date.now());
    } catch (error) {
      return cb(error);
    }
    cb();
  }
  destroy(sid: string, cb: (error?: unknown) => void) {
    try {
      this.db.prepare("DELETE FROM sessions WHERE sid=?").run(sid);
    } catch (error) {
      return cb(error);
    }
    cb();
  }
}
export function sessionOptions(db: DatabaseSync, cfg: Config) {
  const secure = cfg.NODE_ENV === "production";
  return {
    name: secure ? "__Host-techbuddy" : "techbuddy.dev",
    store: new SQLiteStore(db, cfg),
    secret: cfg.SESSION_SECRET,
    rolling: true,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure,
      httpOnly: true,
      sameSite: "lax" as const,
      path: "/",
      maxAge: cfg.IDLE_SECONDS * 1000,
    },
  };
}
