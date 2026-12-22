import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  await expect(page.locator("h1")).toHaveText("From Vision to Reality");
});
test("About sections, values, disciplines and assessment labels", async ({
  page,
}) => {
  await expect(page.locator("header [aria-current]")).toHaveText("About");
  await expect(page.locator(".about-page h2:visible")).toHaveText([
    "Building Technology With Purpose",
    "Mission & Vision",
    "Our Core Values",
    "Working Together",
    "Our Work",
    "Our Development Approach",
    "Let’s Build Something Great Together",
  ]);
  await expect(page.locator(".ab-features h3")).toHaveText([
    "Mission",
    "Vision",
    "Innovation",
    "Quality",
    "Scalability",
    "Reliability",
    "Web Engineering",
    "Experience Design",
    "AI & Automation",
    "Product Development",
  ]);
  await expect(page.getByText(/Proposed statements/)).toBeVisible();
  await expect(page.getByText(/To create useful/)).toBeVisible();
  await expect(page.getByText(/To explore innovative/)).toBeVisible();
  await expect(page.locator("#work article h3")).toHaveText([
    "Startup Website",
    "Learning Platform",
    "Business Workflow",
  ]);
  await expect(page.locator("#work small")).toHaveText([
    "Implemented assessment prototype.",
    "Implemented assessment prototype.",
    "Illustrative concept.",
  ]);
  await expect(page.locator(".sv-process li")).toHaveCount(4);
});
test("About project links and ocean actions", async ({ page }) => {
  for (const [name, heading] of [
    ["Explore Website", "Building Digital"],
    ["Explore Academy", "Dive Into"],
    ["Our Services", "Technology That"],
    ["Explore Services", "Technology That"],
    ["Get in Touch", "Building Digital"],
  ]) {
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page.locator("h1")).toContainText(heading);
    if (name === "Get in Touch")
      await expect(page.locator("#contact h2")).toBeInViewport();
    await page.goBack();
    await expect(page.locator(".about-page")).toBeVisible();
  }
});
test("Workflow disclosure, keyboard loop, focus restoration and service deep link", async ({
  page,
}) => {
  await page.getByText("Explore Our Work").click();
  await expect(page.locator("#work > h2")).toBeInViewport();
  const open = page.getByRole("button", { name: "Explore Concept" });
  await open.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Business Workflow" });
  await expect(dialog).toHaveAccessibleDescription(
    /not an implemented client project/,
  );
  const close = dialog.getByRole("button");
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await dialog.getByRole("link").click();
  await expect(page.getByRole("tab", { selected: true })).toHaveText(
    "Digital Solutions",
  );
});
test("About mobile menu, theme persistence, reduced motion and responsive dialog", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.getByLabel("Toggle navigation").click();
  await expect(page.locator("header [aria-current]")).toBeVisible();
  await page.keyboard.press("Escape");
  for (const theme of ["dark", "light"]) {
    if (theme === "light") {
      await page.getByLabel("Light mode").click();
      await page.reload();
    }
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(page.locator(".sv-scene .jelly").first()).toHaveCSS(
      "animation-name",
      "none",
    );
    for (const width of [
      320, 375, 390, 414, 480, 600, 768, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: width < 600 ? 540 : 880 });
      await expect(page.locator(".ab-projects")).toBeVisible();
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            [
              ...document.querySelectorAll(
                ".about-page :is(article,h1,h2,h3,.btn,.sv-panel)",
              ),
            ].every((el) => el.scrollWidth <= el.clientWidth + 1),
        ),
        theme + width,
      ).toBe(true);
      await page.getByText("Explore Concept").click();
      const modal = page.getByRole("dialog");
      await expect(modal).toBeVisible();
      expect(
        await modal.evaluate(
          (el) =>
            el.scrollWidth <= el.clientWidth && el.clientHeight <= innerHeight,
        ),
      ).toBe(true);
      await modal.getByRole("button").click();
      await expect(modal).toBeHidden();
    }
  }
});
