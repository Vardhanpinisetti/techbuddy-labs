import { test, expect } from "@playwright/test";
const key = "techbuddy.academy.v1";
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/academy/");
  await expect(page.locator("h1")).toHaveText("Dive Into Your Future");
});
test("catalogue combines skills and categories and clears empty results", async ({
  page,
}) => {
  const search = page.getByRole("searchbox"),
    titles = page.locator("article h3");
  await expect(titles).toHaveCount(6);
  await page.getByRole("link", { name: "Explore Courses" }).first().click();
  await expect(search).toBeInViewport();
  await search.fill("ai");
  await expect(titles).toHaveText(["AI & Automation Essentials"]);
  await search.fill("  SEMANTIC html ");
  await expect(titles).toHaveText(["Modern Web Development"]);
  await search.fill("web development");
  await expect(titles).toHaveCount(2);
  await page
    .getByRole("button", { name: "Web Development", exact: true })
    .click();
  await search.fill("typed props");
  await expect(titles).toHaveText(["React & TypeScript"]);
  await page.getByRole("button", { name: "Cloud", exact: true }).click();
  await expect(page.getByText("No courses found")).toBeVisible();
  await page.getByText("Clear filters").click();
  await expect(search).toHaveValue("");
  await expect(titles).toHaveCount(6);
  await expect(
    page.getByRole("button", { name: "All", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});
test("course dialog restores focus and progress is unique, resumable and resettable", async ({
  page,
}) => {
  const open = page.locator("article button").first(),
    modal = page.getByRole("dialog"),
    bar = page.getByRole("progressbar");
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  await open.press("Enter");
  await expect(modal).toHaveAccessibleName("Modern Web Development");
  await expect(modal).toHaveCSS("width", "560px");
  await expect(modal.locator("h2")).toBeFocused();
  await expect(modal.locator("ol button")).toHaveCount(4);
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await modal.getByText("Start Learning").click();
  await expect(modal.locator("h2")).toHaveAccessibleDescription(
    "Lesson 1 of 4",
  );
  await expect(modal.getByText("Practice exercise")).toBeVisible();
  await expect(modal.locator("h2")).toHaveText("Structure a page with HTML");
  await modal.getByText("Mark as Complete").click();
  await expect(modal.getByRole("status")).toContainText("1 of 4");
  await page.keyboard.press("Escape");
  await expect(bar).toHaveAttribute("aria-valuenow", "25");
  await page.locator("#learning li button").first().click();
  await expect(modal.getByText("Mark as Complete")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await page.getByLabel("Light mode").click();
  await expect(bar).toHaveAttribute("aria-valuenow", "25");
  await page.reload();
  await expect(bar).toHaveAttribute("aria-valuenow", "25");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Continue Learning" }).click();
  await expect(modal.locator("h2")).toHaveText("Style a project card");
  for (let i = 2; i <= 4; i++) {
    await expect(modal.locator("h2")).toHaveAccessibleDescription(
      "Lesson " + i + " of 4",
    );
    await modal.getByText("Mark as Complete").click();
    await expect(modal.getByRole("status")).toContainText(i + " of 4");
    if (i < 4) await modal.getByText("Continue Learning").click();
  }
  await modal.getByText("Done").click();
  await expect(bar).toHaveAttribute("aria-valuenow", "100");
  await page.getByRole("button", { name: "Reset Progress" }).click();
  await modal.getByText("Reset this course").click();
  await page.reload();
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
});
test("all courses have lessons and independent completion", async ({
  page,
}) => {
  const modal = page.getByRole("dialog");
  for (const open of await page.locator("article button").all()) {
    await open.click();
    await expect(modal.locator("ol button")).toHaveCount(4);
    await expect(modal.locator("ul li")).toHaveCount(3);
    await modal.getByText("Start Learning").click();
    await expect(modal.locator(".ac-exercise p")).not.toBeEmpty();
    await modal.getByText("Mark as Complete").click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      "25",
    );
  }
  await page.getByRole("button", { name: "Reset Progress" }).click();
  await modal.getByText("Reset this course").click();
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "0",
  );
  await page.locator("article button").first().click();
  await expect(modal.getByText("Continue Learning")).toBeVisible();
});
test("invalid progress data and unavailable storage are safe", async ({
  page,
}) => {
  for (const [raw, value] of [
    ["{bad", "0"],
    [
      JSON.stringify({
        selected: "fake",
        completed: { web: ["html", "html", "missing", 42], unknown: ["x"] },
      }),
      "25",
    ],
  ]) {
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, raw]);
    await page.reload();
    await expect(page.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      value,
    );
  }
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw Error("blocked");
    };
  });
  await page.locator("article button").nth(1).click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".ac-storage")).toContainText("unavailable");
});
test("FAQ supports keyboard and one open answer", async ({ page }) => {
  const q = page.locator(".ac-faq button");
  await expect(q).toHaveCount(5);
  await q.first().press("Enter");
  await expect(q.first()).toHaveAttribute("aria-expanded", "true");
  await q.last().press("Space");
  await expect(q.first()).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#answer-4")).toHaveAttribute(
    "aria-hidden",
    "false",
  );
  await q.last().press("Enter");
  await expect(q.last()).toHaveAttribute("aria-expanded", "false");
});
test("responsive Academy in both themes and short mobile lesson dialogue", async ({
  page,
}) => {
  await page.evaluate(() => document.fonts.ready);
  for (const mode of ["dark", "light"]) {
    if (mode === "light") await page.getByLabel("Light mode").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", mode);
    for (const width of [
      320, 375, 390, 414, 480, 600, 768, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: width < 500 ? 650 : 900 });
      const issues = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            ".academy :is(h1,h2,h3,p,article,input,button,a,section.wrap)",
          ),
        ]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            return (
              r.left < -1 ||
              r.right > innerWidth + 1 ||
              e.scrollWidth > e.clientWidth + 3
            );
          })
          .map((e) => e.textContent?.slice(0, 38)),
      );
      expect.soft(issues, mode + width).toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      expect(
        await page
          .locator(".ac-catalog .cards")
          .evaluate(
            (e) => getComputedStyle(e).gridTemplateColumns.split(" ").length,
          ),
      ).toBe(width <= 680 ? 1 : width <= 1050 ? 2 : 3);
    }
    await page.setViewportSize({ width: 320, height: 360 });
    await page.locator("article button").last().click();
    const modal = page.getByRole("dialog");
    await modal.getByText("Start Learning").click();
    await expect(modal.locator(".ac-exercise")).toBeVisible();
    expect(await modal.evaluate((e) => e.scrollWidth <= e.clientWidth)).toBe(
      true,
    );
    await modal.getByLabel("Close").click();
  }
});

test("course cards highlight individually, release on exit and work by keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const cards = page.locator("article");
  await cards.first().evaluate((el) => el.scrollIntoView({ block: "center" }));
  const reflections = () =>
    cards.evaluateAll((els) =>
      els.map((el) => getComputedStyle(el, "::before").opacity),
    );
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.getByLabel("Light mode").click();
    await page.mouse.move(1, 1);
    await expect.poll(reflections).toEqual(Array(6).fill("0"));
    await cards.nth(1).hover({ position: { x: 38, y: 80 } });
    await expect.poll(reflections).toEqual(["0", "1", "0", "0", "0", "0"]);
    await page.mouse.move(1, 1);
    await expect.poll(reflections).toEqual(Array(6).fill("0"));
  }
  await cards.first().locator("button").focus();
  await page.keyboard.press("Tab");
  await expect(cards.nth(1).locator("button")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    "UI/UX Design Fundamentals",
  );
});
