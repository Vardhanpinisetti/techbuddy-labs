import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { createApp } from "../src/app.ts";
import { open, seed, migrate } from "../src/db.ts";
import { config } from "../src/config.ts";
export async function fixture(idle = 1800, absolute = 28800) {
  const db = open(":memory:");
  migrate(db);
  migrate(db);
  const secrets = new Map<string, string>();
  await seed(db, async (email) => {
    const secret = randomBytes(24).toString("hex");
    secrets.set(email, secret);
    return secret;
  });
  const cfg = config({
    NODE_ENV: "test",
    PORT: "4174",
    APP_ORIGIN: "http://127.0.0.1:5380",
    SESSION_SECRET: randomBytes(48).toString("hex"),
    DATABASE_PATH: ":memory:",
    IDLE_SECONDS: String(idle),
    ABSOLUTE_SECONDS: String(absolute),
  });
  const app = await createApp(db, cfg);
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("No port");
  return {
    db,
    cfg,
    secrets,
    url: "http://127.0.0.1:" + address.port,
    close() {
      server.close();
      server.closeAllConnections();
      db.close();
    },
  };
}
