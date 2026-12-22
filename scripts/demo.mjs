import { spawn } from "node:child_process";
import { createServer } from "vite";
const vite = await createServer({
  mode: "connected",
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
});
const child = spawn(process.execPath, ["--env-file=.env", "src/index.ts"], {
  cwd: "server",
  stdio: ["inherit", "inherit", "inherit", "ipc"],
});
// Do not advertise the frontend until the API is ready for login.
child.once("message", async (message) => {
  if (message !== "ready") return;
  try {
    await vite.listen();
    vite.printUrls();
  } catch {
    console.error("Could not start the demo frontend on loopback port 5173.");
    child.kill();
  }
});
child.on("exit", async (code) => {
  await vite.close();
  process.exitCode = code ?? 1;
});
for (const signal of ["SIGINT", "SIGTERM"])
  process.once(signal, () => child.kill());
