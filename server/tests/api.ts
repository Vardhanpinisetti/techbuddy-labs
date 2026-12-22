import { test } from "node:test";
import assert from "node:assert/strict";
import { fixture } from "./fixture.ts";
import { sessionOptions } from "../src/sessions.ts";
import { config } from "../src/config.ts";
import { setTimeout as wait } from "node:timers/promises";

async function setup(idle?: number, absolute?: number) {
  const f = await fixture(idle, absolute);
  function client() {
    let cookie = "",
      token = "";
    async function send(
      path: string,
      status: number,
      body?: unknown,
      overrides: Record<string, string> = {},
      method = body === undefined ? "GET" : "POST",
    ) {
      const response = await fetch(f.url + "/api/" + path, {
        method,
        headers: {
          cookie,
          origin: f.cfg.APP_ORIGIN,
          "content-type": "application/json",
          "x-csrf-token": token,
          ...overrides,
        },
        body: typeof body === "string" ? body : JSON.stringify(body),
      });
      assert.equal(
        response.status,
        status,
        path + " expected " + status + ", received " + response.status,
      );
      assert.equal(response.headers.get("cache-control"), "no-store");
      assert.equal(response.headers.get("x-content-type-options"), "nosniff");
      const text = await response.text();
      assert.ok(
        !/password_hash|SESSION_SECRET|sqlite|stack|node_modules/i.test(text),
      );
      for (const secret of f.secrets.values())
        assert.ok(!text.includes(secret));
      const set = response.headers.get("set-cookie");
      if (set) cookie = set.split(";")[0];
      const data = text ? JSON.parse(text) : null;
      if (status >= 400) assert.deepEqual(Object.keys(data), ["error"]);
      return { data, set };
    }
    async function csrf() {
      const result = await send("auth/csrf", 200);
      token = result.data.token;
      return result.set;
    }
    async function login(email = "admin-a@example.test") {
      await csrf();
      const old = cookie;
      const user = await send("auth/login", 200, {
        email: " " + email.toUpperCase() + " ",
        password: f.secrets.get(email),
      });
      assert.ok(cookie !== old);
      return { old, user: user.data };
    }
    return { send, csrf, login, cookie: () => cookie };
  }
  return { ...f, client };
}
test("session rotation, cookies, headers, stale CSRF, logout and replay rejection", async (t) => {
  const f = await setup();
  t.after(f.close);
  const c = f.client();
  await c.send("auth/me", 401);
  await c.send("tenants/1/projects", 401);
  const cookie = await c.csrf();
  assert.ok(
    cookie?.includes("HttpOnly") &&
      cookie.includes("SameSite=Lax") &&
      cookie.includes("Path=/") &&
      !cookie.includes("Domain=") &&
      !cookie.includes("Secure"),
  );
  assert.throws(() =>
    config({
      ...process.env,
      NODE_ENV: "production",
      APP_ORIGIN: "http://127.0.0.1",
    }),
  );
  const prod = sessionOptions(f.db, { ...f.cfg, NODE_ENV: "production" });
  assert.ok(prod.cookie.secure && prod.name.startsWith("__Host-"));
  const { old, user } = await c.login();
  assert.deepEqual(Object.keys(user).sort(), ["email", "id", "memberships"]);
  await c.send("auth/me", 401, undefined, { cookie: old });
  await c.send("auth/me", 200);
  await c.send("auth/logout", 403, {});
  await c.csrf();
  const previous = c.cookie();
  const { set } = await c.send("auth/logout", 204, {});
  assert.ok(set?.includes("1970"));
  await c.send("auth/me", 401, undefined, { cookie: previous });
});
test("generic rejection for wrong, unknown and inactive accounts, account and IP limits", async (t) => {
  const f = await setup();
  t.after(f.close);
  const c = f.client();
  await c.csrf();
  const email = "admin-a@example.test";
  const invalid = { email, password: "invalid" };
  const first = await c.send("auth/login", 401, invalid);
  f.db.exec("UPDATE users SET account_status='inactive' WHERE id=1");
  for (const body of [
    { ...invalid, email: "unknown@example.test" },
    { email, password: f.secrets.get(email) },
  ]) {
    assert.deepEqual((await c.send("auth/login", 401, body)).data, first.data);
  }
  for (let i = 0; i < 4; i++) await c.send("auth/login", 401, invalid);
  await c.send("auth/login", 429, invalid);
  for (let i = 0; i < 17; i++) await c.send("auth/login", 400, {});
  await c.send("auth/login", 429, {});
});
test("CSRF, origin, schema, content type, size, malformed JSON and safe errors", async (t) => {
  const f = await setup();
  t.after(f.close);
  const c = f.client();
  await c.csrf();
  for (const token of ["", "wrong"])
    await c.send("auth/login", 403, {}, { "x-csrf-token": token });
  await c.send("auth/login", 403, {}, { origin: "https://other.test" });
  await c.send("auth/login", 400, {}, { "content-type": "text/plain" });
  await c.send("auth/login", 400, "{");
  await c.send("auth/login", 413, { value: "a".repeat(9000) });
  await c.send("auth/login", 400, {
    email: "' OR 1=1 --",
    password: "invalid",
  });
  await c.send("auth/login", 400, {
    email: "admin-a@example.test",
    password: "invalid",
    role: "ADMIN",
  });
  await c.send("auth/login", 400, {
    email: "admin-a@example.test",
    password: "x".repeat(129),
  });
  await c.send("auth/me?tenantId=1", 400);
  await c.login();
  f.db.exec("DROP TABLE projects");
  await c.send("tenants/1/projects", 500);
});
test("each tenant isolated for list, single and update, membership checked every time", async (t) => {
  const f = await setup();
  t.after(f.close);
  for (const [i, email] of [
    "admin-a@example.test",
    "admin-b@example.test",
  ].entries()) {
    const c = f.client();
    await c.login(email);
    await c.csrf();
    const own = "tenants/" + (1 + i) + "/projects";
    const other = "tenants/" + (2 - i) + "/projects";
    const item = own + "/" + (1 + 2 * i);
    const status = { status: "Complete" };
    assert.equal((await c.send(own, 200)).data.length, 2);
    await c.send(item, 200);
    await c.send(item, 403, status, { "x-csrf-token": "" }, "PATCH");
    await c.send(item, 403, status, { origin: "https://other.test" }, "PATCH");
    for (const path of [
      other + "/" + (3 - 2 * i),
      own + "/" + (3 - 2 * i),
      own + "/999",
    ]) {
      assert.deepEqual(
        (await c.send(path, 404)).data,
        (await c.send(other, 404)).data,
      );
      await c.send(path, 404, status, {}, "PATCH");
    }
    for (const body of [
      { ...status, role: "ADMIN" },
      { ...status, tenantId: 2 },
      { status: "<b>test</b>" },
      { status: "' OR 1=1 --" },
    ])
      await c.send(item, 400, body, {}, "PATCH");
    await c.send(own + "/invalid", 400);
    assert.equal(
      (await c.send(item, 200, status, {}, "PATCH")).data.status,
      "Complete",
    );
    f.db
      .prepare(
        "UPDATE memberships SET role='MEMBER' WHERE user_id=(SELECT id FROM users WHERE email=?)",
      )
      .run(email);
    await c.send(item, 403, status, {}, "PATCH");
    f.db
      .prepare("UPDATE users SET account_status='inactive' WHERE email=?")
      .run(email);
    await c.send(item, 401);
  }
  const member = f.client();
  await member.login("member-a@example.test");
  await member.csrf();
  await member.send("tenants/1/projects/2", 200);
  await member.send(
    "tenants/1/projects/2",
    403,
    { status: "Active", role: "ADMIN" },
    {},
    "PATCH",
  );
});
test("idle and absolute limits enforced by store even with cookie replay", async (t) => {
  const f = await setup(2, 3);
  t.after(f.close);
  const idle = f.client(),
    active = f.client();
  await idle.login();
  await active.login();
  await wait(1150);
  await active.send("auth/me", 200);
  await wait(1100);
  await idle.send("auth/me", 401);
  await active.send("auth/me", 200);
  await wait(1050);
  await active.send("auth/me", 401);
});
