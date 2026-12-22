import password from "@inquirer/password";
import { config } from "./config.ts";
import { migrate, open, seed } from "./db.ts";
const db = open(config().DATABASE_PATH);
try {
  migrate(db);
  if (process.argv[2] === "seed") {
    if (!process.stdin.isTTY)
      throw new Error("Seed from an interactive terminal");
    await seed(db, (email) =>
      password({
        message: "New unique demo password for " + email,
        validate: (v) =>
          (v.trim().length >= 16 && v.length <= 128) || "Use 16–128 characters",
      }),
    );
  }
  console.log("Database ready.");
} finally {
  db.close();
}
