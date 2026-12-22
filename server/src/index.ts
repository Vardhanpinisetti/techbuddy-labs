import { config } from "./config.ts";
import { open } from "./db.ts";
import { createApp } from "./app.ts";
import { createServer } from "node:https";
import { readFileSync } from "node:fs";
const cfg = config();
if (
  process.send &&
  (cfg.NODE_ENV !== "development" ||
    cfg.PORT !== 4174 ||
    cfg.APP_ORIGIN !== "http://127.0.0.1:5173")
)
  throw new Error(
    "The combined demo requires the development ports in .env.example",
  );
const db = open(cfg.DATABASE_PATH);
if (db.prepare("PRAGMA user_version").get()?.user_version !== 1)
  throw new Error("Run npm run migrate first");
const app = await createApp(db, cfg);
const ready = () => {
  console.log("Demo server listening on loopback port", cfg.PORT);
  process.send?.("ready");
};
if (process.send) process.once("disconnect", () => process.exit());
if (cfg.NODE_ENV === "production")
  createServer(
    { key: readFileSync(cfg.TLS_KEY!), cert: readFileSync(cfg.TLS_CERT!) },
    app,
  ).listen(cfg.PORT, "127.0.0.1", ready);
else app.listen(cfg.PORT, "127.0.0.1", ready);
