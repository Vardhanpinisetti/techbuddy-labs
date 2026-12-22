import { test, expect } from "@playwright/test";
import { services } from "../src/data/services";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services");
  await expect(page.locator("h1")).toHaveText(
    "Technology That Moves You Forward",
  );
});
test("service catalogue and all five contact handoffs", async ({ page }) => {
  const cards = page.locator(".sv .card");
  await expect(cards.locator("h3")).toHaveText([
    "Web Development",
    "AI & Automation",
    "UI/UX Design",
    "Software Development",
    "Digital Solutions",
  ]);
  await page.getByText("Explore Services").click();
  await expect(page.locator("#catalogue h2")).toBeInViewport();
  for (const [i, item] of services.entries()) {
    await cards.nth(i).click();
    await expect(page.getByRole("tab", { selected: true })).toHaveText(
      item.name,
    );
    await expect(page.getByRole("tabpanel")).toBeInViewport();
    await expect(page.getByRole("tabpanel").locator("h3")).toHaveText(
      item.title,
    );
    await expect(page.getByRole("tabpanel").locator("li")).toHaveText([
      ...item.capabilities,
    ]);
    await expect(
      page.locator(".sv-detail .render img.night").first(),
    ).toHaveAttribute("src", new RegExp(item.id + "\\.webp$"));
    await page.getByText("Discuss This Service").click();
    await expect(page.locator("#contact h2")).toBeInViewport();
    await expect(page.locator("#subject")).toHaveValue(item.name);
    await expect(page.locator("#subject")).toHaveAttribute(
      "aria-invalid",
      "false",
    );
    await page.goBack();
    await expect(cards).toHaveCount(5);
  }
});
test("draft survives public navigation, invalid service IDs are ignored and generic actions open contact", async ({
  page,
}) => {
  for (const link of await page
    .getByRole("link", { name: "Start a Project" })
    .all()) {
    await link.click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator("#subject")).toHaveValue("");
    await page.goBack();
  }
  await page.goto("/?service=unexpected#contact");
  await expect(page.locator("#subject")).toHaveValue("");
  await page.locator("#message").fill("Build a sample page");
  await page
    .locator("#contact button[type=submit],#contact form button")
    .first()
    .click();
  await expect(page.locator("#subject")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await page.locator("header nav").getByText("Services").click();
  await page.getByRole("tab", { name: "UI/UX Design" }).click();
  await page.getByText("Discuss This Service").click();
  await expect(page.locator("#message")).toHaveValue("Build a sample page");
  await expect(page.locator("#subject")).toHaveValue("UI/UX Design");
  await expect(page.locator("#subject")).toHaveAttribute(
    "aria-invalid",
    "false",
  );
  await page.reload();
  await expect(page.locator("#subject")).toHaveValue("UI/UX Design");
});
test("keyboard tabs, FAQ and reduced motion", async ({ page }) => {
  await page.locator(".sv .card").first().press("Enter");
  for (const [key, i] of [
    ["ArrowLeft", 4],
    ["Home", 0],
    ["ArrowRight", 1],
    ["End", 4],
  ] as const) {
    await page.keyboard.press(key);
    const current = page.getByRole("tab", { selected: true });
    await expect(current).toBeFocused();
    await expect(current).toHaveText(services[i].name);
  }
  const faq = page.locator(".sv-faq button");
  await expect(faq).toHaveCount(5);
  for (const button of await faq.all()) {
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const answer = page.locator(
      "#" + (await button.getAttribute("aria-controls")),
    );
    await expect(answer).toBeVisible();
    await button.press("Space");
    await expect(answer).not.toBeVisible();
  }
  await expect(page.locator(".sv .jelly").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});
test("service layout, theme persistence and mobile navigation", async ({
  page,
}) => {
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.getByLabel("Light mode").click();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(page.locator("header [aria-current]")).toHaveText("Services");
    // The shared header mounts before the lazy page finishes its route focus effect.
    await expect(page).toHaveTitle("Services | TechBuddy Labs");
    await expect(page.locator(".sv-hero h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [
      320, 375, 390, 414, 480, 600, 768, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 840 });
      const issues = await page.evaluate(() => {
        const issues: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth)
          issues.push("overflow");
        for (const el of document.querySelectorAll(
          ".sv :is(h1,h2,h3,p,button,a,li,.sv-panel)",
        )) {
          const box = el.getBoundingClientRect();
          if (
            box.left < -1 ||
            box.right > innerWidth + 1 ||
            el.scrollWidth > el.clientWidth + 2
          )
            issues.push(el.textContent?.slice(0, 35) ?? "");
        }
        return issues;
      });
      expect.soft(issues, theme + width).toEqual([]);
    }
    await page.setViewportSize({ width: 390, height: 800 });
    await page.getByLabel("Toggle navigation").click();
    await expect(page.locator("header [aria-current]")).toBeVisible();
    await page.locator("header [aria-current]").click();
    await expect(page.getByLabel("Toggle navigation")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    await page.locator(".sv .card").last().click();
    await expect(page.getByRole("tab", { selected: true })).toHaveText(
      "Digital Solutions",
    );
    await expect(
      page
        .locator(".sv-detail .render ." + (theme === "dark" ? "night" : "day"))
        .first(),
    ).toHaveCSS("opacity", "1");
  }
});
test("card glow follows the pointer independently of selected tab", async ({
  page,
}) => {
  const cards = page.locator(".sv .card");
  const border = () =>
    cards.evaluateAll((nodes) =>
      nodes.map((n) => getComputedStyle(n).borderColor),
    );
  for (const mode of ["dark", "light"]) {
    if (mode === "light") await page.getByLabel("Light mode").click();
    await page.mouse.move(0, 0);
    const neutral = await border();
    expect(new Set(neutral).size).toBe(1);
    for (let i = 0; i < 5; i++) {
      await cards.nth(i).hover();
      const state = await border();
      expect(state.filter((c, j) => c !== neutral[j])).toHaveLength(1);
      expect(state[i]).not.toBe(neutral[i]);
    }
    await page.mouse.move(0, 0);
    expect(await border()).toEqual(neutral);
  }
});
