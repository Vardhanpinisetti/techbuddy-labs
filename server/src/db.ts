import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import argon2 from "argon2";

export const hash = (password: string) =>
  argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1,
  });
export function open(path: string) {
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000");
  return db;
}
export function migrate(db: DatabaseSync) {
  const version = db.prepare("PRAGMA user_version").get()!.user_version;
  if (version === 1) return;
  if (version !== 0) throw new Error("Unsupported database version");
  db.exec(`BEGIN IMMEDIATE;
 CREATE TABLE tenants(id INTEGER PRIMARY KEY,name TEXT UNIQUE NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) STRICT;
 CREATE TABLE users(id INTEGER PRIMARY KEY,email TEXT UNIQUE NOT NULL COLLATE NOCASE,password_hash TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,account_status TEXT NOT NULL DEFAULT 'active' CHECK(account_status IN ('active','inactive'))) STRICT;
 CREATE TABLE memberships(user_id INTEGER REFERENCES users(id),tenant_id INTEGER REFERENCES tenants(id),role TEXT NOT NULL CHECK(role IN ('ADMIN','MEMBER')),PRIMARY KEY(user_id,tenant_id)) STRICT;
 CREATE INDEX tenant_members ON memberships(tenant_id,user_id);
 CREATE TABLE projects(id INTEGER PRIMARY KEY,tenant_id INTEGER NOT NULL REFERENCES tenants(id),name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 80),description TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN ('Planned','Active','Complete'))) STRICT;
 CREATE INDEX tenant_projects ON projects(tenant_id,id);
 CREATE TABLE sessions(sid TEXT PRIMARY KEY,data TEXT NOT NULL,expires INTEGER NOT NULL) STRICT;
 CREATE INDEX expiry ON sessions(expires);
 PRAGMA user_version=1; COMMIT;`);
}
export async function seed(
  db: DatabaseSync,
  password: (email: string) => Promise<string>,
) {
  if (db.prepare("SELECT 1 FROM tenants").get())
    throw new Error("Database already seeded");
  db.exec("BEGIN IMMEDIATE");
  try {
    for (const letter of ["A", "B"]) {
      const tenant = db
        .prepare("INSERT INTO tenants(name) VALUES (?)")
        .run("Demo Business " + letter).lastInsertRowid;
      for (const role of ["ADMIN", "MEMBER"]) {
        const email =
          role.toLowerCase() + "-" + letter.toLowerCase() + "@example.test";
        const user = db
          .prepare("INSERT INTO users(email,password_hash) VALUES (?,?)")
          .run(email, await hash(await password(email))).lastInsertRowid;
        db.prepare("INSERT INTO memberships VALUES (?,?,?)").run(
          user,
          tenant,
          role,
        );
      }
      const insert = db.prepare(
        "INSERT INTO projects(tenant_id,name,description,status) VALUES (?,?,?,?)",
      );
      insert.run(
        tenant,
        letter + " · Design system",
        "Review accessible components and color contrast.",
        "Active",
      );
      insert.run(
        tenant,
        letter + " · Release checklist",
        "Plan the next round of interface testing.",
        "Planned",
      );
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
