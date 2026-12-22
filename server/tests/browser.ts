import { chromium } from "playwright";
import { createServer } from "vite";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { fixture } from "./fixture.ts";

const f = await fixture();
const origin = f.cfg.APP_ORIGIN;
const vite = await createServer({
  mode: "connected",
  server: {
    host: "127.0.0.1",
    port: 5380,
    strictPort: true,
    watch: null,
    hmr: false,
    proxy: { "/api": { target: f.url } },
  },
});
const dir = "step8.local/gallery/";
mkdirSync(dir, { recursive: true });
const names: string[] = [];
await vite.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 950 },
    reducedMotion: "reduce",
  });
  p.setDefaultNavigationTimeout(60000);
  p.setDefaultTimeout(30000);
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.name));
  async function shot(name: string) {
    await p.evaluate(() => document.fonts.ready);
    await p.locator(".auth-card").waitFor();
    await p.evaluate(async () => {
      await Promise.all([...document.images].map((image) => image.decode()));
      await Promise.allSettled(
        document.getAnimations()
          .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
          .map((animation) => animation.finished),
      );
    });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.screenshot({
      path: dir + name + ".png",
      fullPage: true,
      style: ".security-demo>h1+p:not([role]){visibility:hidden}",
    });
    names.push(name);
  }
  async function signIn(email: string) {
    await p.locator("#login-email").fill(email);
    await p.locator("#login-password").fill(f.secrets.get(email)!);
    await p.locator("button[type=submit]").click();
  }
  const logout = p.getByRole("button", { name: "Log Out" });
  await p.goto(origin + "/security-demo", { waitUntil: "domcontentloaded" });
  await p.getByText(/Sign in required/).waitFor();
  assert.equal(await p.locator("article").count(), 0);
  await shot("unauthorized");
  await p.getByRole("link", { name: "Log In" }).click();
  await p.locator("#login-password").waitFor();
  await shot("login-dark");
  await p.getByLabel("Light mode").click();
  await shot("login-light");
  await p.getByLabel("Light mode").click();
  await signIn("admin-a@example.test");
  await logout.waitFor();
  assert.equal(await p.locator("article").count(), 2);
  await p.locator("select").first().selectOption("Complete");
  await p.getByText("Project status updated.").waitFor();
  await p.reload();
  await logout.waitFor();
  assert.equal(await p.locator("select").first().inputValue(), "Complete");
  await shot("administrator-dark");
  await p.getByLabel("Light mode").click();
  await shot("administrator-light");
  for (const width of [320, 390, 768]) {
    await p.setViewportSize({ width, height: 760 });
    await shot("administrator-" + width);
  }
  await logout.click();
  await p.getByText(/Signed out of/).waitFor();
  await shot("logout");
  await p.setViewportSize({ width: 1280, height: 940 });
  await signIn("member-b@example.test");
  await p.getByText(/Demo Business B/).waitFor();
  assert.equal(await p.locator("select").count(), 0);
  assert.equal(await p.getByText(/Read only/).count(), 2);
  await shot("member-light");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.getByLabel("Light mode").click();
  await shot("member-mobile");
  f.db.exec("UPDATE sessions SET expires=0");
  await p.reload();
  await p.getByText(/has expired/).waitFor();
  await shot("expired");
  await p.goto(origin + "/login");
  await p.route("**/api/**", (r) => r.abort());
  await signIn("member-b@example.test");
  await p.getByText(/Sign-in unavailable/).waitFor();
  assert.equal(new URL(p.url()).pathname, "/login");
  assert.deepEqual(errors, []);
  writeFileSync(
    dir + "index.html",
    '<!doctype html><meta charset="utf-8"><title>Security demo</title><style>body{background:#021d2c;color:white;font:16px system-ui;margin:5%}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}a{color:orange}img{width:100%;height:340px;object-fit:contain;display:block}</style><h1>Security demo</h1><p>Account identifiers hidden for review.</p><main>' +
      names
        .map(
          (n) =>
            '<a href="' +
            n +
            '.png"><img src="' +
            n +
            '.png" alt="">' +
            n +
            "</a>",
        )
        .join("") +
      "</main>",
  );
  console.log(
    "Connected browser checks passed:",
    names.join(", "),
    "and unavailable API",
  );
} finally {
  await browser.close();
  await vite.close();
  f.close();
}
