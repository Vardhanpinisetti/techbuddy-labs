import { expect, test } from "@playwright/test";

test("keyboard skip, reduced motion and responsive theme artwork", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const images: string[] = [];
  page.on("request", (r) => {
    if (r.resourceType() === "image") images.push(new URL(r.url()).pathname);
  });
  await page.goto("/");
  const hero = page.locator(".scene.night .jelly");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  await expect(hero).not.toHaveAttribute("loading", "lazy");
  await expect
    .poll(() => hero.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);
  expect(
    images.filter((url) => url.endsWith("/jelly-mobile.webp")),
  ).toHaveLength(1);
  expect(images.some((url) => /\/(jelly\.webp|sunfish|lagoon)/.test(url))).toBe(
    false,
  );
  await expect(page.locator(".pause-motion")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.getByLabel("Light mode").click();
  await expect(page.locator(".scene.day .jelly")).toHaveJSProperty(
    "complete",
    true,
  );
  await expect
    .poll(() =>
      page
        .locator(".scene.day .jelly")
        .evaluate((el: HTMLImageElement) => el.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("pause and resume decorative motion without moving navigation off screen", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const pause = page.getByRole("button", { name: "Pause decorative motion" });
  await pause.focus();
  await page.keyboard.press("Space");
  await expect(pause).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".scene.night .jelly")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  for (const width of [320, 390, 961, 1024, 1100, 1440]) {
    await page.setViewportSize({ width, height: 812 });
    await expect(pause).toBeInViewport({ ratio: 1 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  await pause.press("Enter");
  await expect(pause).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".scene.night .jelly")).toHaveCSS(
    "animation-play-state",
    /^running(, running)*$/,
  );
});

test("visible service text is in the link name and concept dialog returns focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services/");
  await expect(
    page.getByRole("link", { name: /Web Development.*View Details/i }),
  ).toBeVisible();
  await page.goto("/about/");
  const open = page.getByRole("button", { name: /Explore Concept/ });
  await open.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName(/Business Workflow/i);
  await page.keyboard.press("Tab");
  await expect(dialog.locator(":focus")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
});

test("login announces errors and names the password visibility target", async ({
  page,
}) => {
  await page.goto("/login/");
  await page.locator(".auth-submit").click();
  for (const id of ["login-email", "login-password"]) {
    await expect(page.locator("#" + id)).toHaveAttribute(
      "aria-describedby",
      id + "-error",
    );
    await expect(page.locator("#" + id + "-error")).toHaveRole("alert");
  }
  await expect(
    page.getByRole("button", { name: /show password/i }),
  ).toHaveAttribute("aria-controls", "login-password");
});
