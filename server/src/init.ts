import { readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
writeFileSync(
  ".env",
  readFileSync(".env.example", "utf8").replace(
    "SESSION_SECRET=",
    "SESSION_SECRET=" + randomBytes(48).toString("hex"),
  ),
  { flag: "wx", mode: 0o600 },
);
console.log(
  "Created local server configuration. Existing files are never replaced.",
);
