import { copyFile, mkdir } from "node:fs/promises";
for (const route of [
  "login",
  "signup",
  "forgot-password",
  "academy",
  "services",
  "careers",
  "about",
  "privacy-policy",
  "terms-of-service",
  "cookie-policy",
  "disclaimer",
  "accessibility",
  "security",
  "help",
]) {
  await mkdir("dist/" + route, { recursive: true });
  await copyFile("dist/index.html", "dist/" + route + "/index.html");
}
await copyFile("dist/index.html", "dist/404.html");
