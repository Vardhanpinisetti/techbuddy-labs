import { test, expect, type Page } from "@playwright/test";
import { roles } from "../src/data/careers";

const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const apply = (page: Page) => button(page, "Open Demo Application");
const submit = (page: Page) => button(page, "Submit Demo Application");
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/careers/");
  await expect(page.locator("h1")).toHaveText("Build Your Future With Us");
});
test("careers navigation, FAQ keyboard controls and reduced motion", async ({
  page,
}) => {
  await expect(page.locator("header [aria-current]")).toHaveText("Careers");
  await expect(page.locator(".sv-hero .jelly").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.locator(".sv-hero").getByText("Our Hiring Process").click();
  await expect(page.locator("#hiring h2")).toBeInViewport();
  const faq = page.locator(".sv-faq button");
  await expect(faq).toHaveCount(5);
  for (const q of await faq.all()) {
    await q.press("Enter");
    await expect(q).toHaveAttribute("aria-expanded", "true");
    const answer = page.locator("#" + (await q.getAttribute("aria-controls")));
    await expect(answer).toBeVisible();
    await q.press("Space");
    await expect(answer).not.toBeVisible();
  }
  for (const link of await page
    .getByRole("link", { name: "Explore Opportunities" })
    .all()) {
    await link.click();
    await expect(page.locator("#opportunities h2")).toBeInViewport();
  }
});
test("demo roles, combined search and filters, fallback selection and empty results", async ({
  page,
}) => {
  const list = page.locator(".cr-job h3"),
    title = page.locator(".cr-detail h3"),
    search = page.getByRole("searchbox"),
    type = page.getByLabel("Role type");
  await expect(list).toHaveText([
    "Frontend Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "AI & Automation Intern",
  ]);
  await expect(page.locator(".cr-job .cr-badge")).toHaveText(
    Array(4).fill("Demo role"),
  );
  for (const [value, count] of [
    ["eNgInEeRiNg", 2],
    ["REACT", 2],
    ["python", 1],
    ["product experiences", 1],
    ["Full Stack", 1],
  ] as const) {
    await search.fill(value);
    await expect(list).toHaveCount(count);
  }
  await button(page, "Clear search").click();
  await button(page, "Engineering").click();
  await expect(list).toHaveCount(2);
  await search.fill("databases");
  await type.selectOption("Full-time");
  await expect(title).toHaveText("Full Stack Developer");
  await expect(page.getByRole("status")).toHaveText("1 demo role");
  await type.selectOption("Internship");
  await expect(page.getByText("No matching demo roles.")).toBeVisible();
  await expect(apply(page)).toHaveCount(0);
  await button(page, "Reset filters").click();
  await expect(list).toHaveCount(4);
  await type.selectOption("Internship");
  await expect(title).toHaveText("AI & Automation Intern");
  await expect(list).toHaveCount(1);
});
test("role selection, prefill, focus containment, Escape and restoration", async ({
  page,
}) => {
  for (const role of roles) {
    await button(page, "View Role · " + role.title).press("Enter");
    const details = page.locator("#role-details");
    await expect(details).toBeFocused();
    await expect(details.locator("h3")).toHaveText(role.title);
    await expect(details.locator("li")).toHaveText(role.responsibilities);
    await apply(page).press("Enter");
    const modal = page.getByRole("dialog");
    await expect(modal).toHaveAccessibleName("Apply for " + role.title);
    await expect(modal.getByLabel("Selected Role")).toHaveValue(role.title);
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
    await expect(modal.locator("h2")).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(submit(page)).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button(page, "Close application")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(modal).toHaveCount(0);
    await expect(apply(page)).toBeFocused();
  }
});
test("practice form validates, prevents duplicates and clears data without requests or storage", async ({
  page,
}) => {
  await apply(page).click();
  const modal = page.getByRole("dialog");
  const snapshot = () =>
    page.evaluate(() => [
      JSON.stringify(localStorage),
      JSON.stringify(sessionStorage),
    ]);
  const before = await snapshot(),
    requests: string[] = [];
  page.on("request", (r) => {
    if (
      ["xhr", "fetch", "document", "ping"].includes(r.resourceType()) ||
      r.method() !== "GET" ||
      r.url().includes("candidate")
    )
      requests.push(r.url());
  });
  await submit(page).click();
  await expect(modal.getByRole("alert")).toHaveCount(4);
  await expect(page.locator("#demo-name")).toBeFocused();
  await page.locator("#demo-name").fill("Sample Candidate");
  await page.locator("#demo-email").fill("invalid");
  await page.locator("#demo-portfolio").fill("ftp://example.com");
  await page.locator("#demo-experience").selectOption("Student / Fresher");
  await page.locator("#demo-intro").fill("I enjoy making accessible websites.");
  await submit(page).click();
  await expect(modal.getByText("Enter a valid email address.")).toBeVisible();
  await expect(
    modal.getByText("Enter a valid HTTP or HTTPS URL."),
  ).toBeVisible();
  await page.locator("#demo-email").fill("candidate@example.com");
  await page.locator("#demo-portfolio").fill("https://example.com");
  await modal.getByRole("checkbox").check();
  await submit(page).click();
  await expect(
    modal.getByRole("button", { name: "Simulating…" }),
  ).toBeDisabled();
  await expect(modal.getByRole("status")).toContainText(
    "Demo application completed.",
  );
  await expect(modal.getByRole("status")).toContainText(
    "No information was sent or stored.",
  );
  await button(page, "Done").click();
  await apply(page).click();
  await expect(page.locator("#demo-name")).toHaveValue("");
  await expect(page.locator("#demo-email")).toHaveValue("");
  await expect(modal.getByRole("checkbox")).not.toBeChecked();
  expect(await snapshot()).toEqual(before);
  expect(requests).toEqual([]);
});
test("both careers themes, responsive hero, filters and short mobile dialog", async ({
  page,
}) => {
  test.setTimeout(240000);
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.getByLabel("Light mode").click();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await page.locator(".cr-list").waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [
      320, 375, 390, 414, 480, 600, 768, 1024, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: width < 600 ? 540 : 900 });
      const issues = await page.evaluate(() => {
        const problems: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth)
          problems.push("overflow");
        const art = document
          .querySelector(".sv-hero picture")!
          .getBoundingClientRect();
        for (const el of document.querySelectorAll(
          ".careers :is(h1,h2,h3,button,input,select,p,.btn,.sv-panel)",
        )) {
          const r = el.getBoundingClientRect();
          if (
            r.left < -1 ||
            r.right > innerWidth + 1 ||
            el.scrollWidth > el.clientWidth + 2
          )
            problems.push(el.outerHTML.slice(0, 70));
          if (
            el.closest(".sv-intro") &&
            r.bottom > art.top + 1 &&
            r.right > art.left + 1
          )
            problems.push("hero overlap");
        }
        return problems;
      });
      expect.soft(issues, theme + width).toEqual([]);
      await button(page, "View Role · AI & Automation Intern").click();
      if (width <= 1024)
        await expect(page.locator("#role-details h3")).toBeInViewport();
      await apply(page).click();
      const modal = page.getByRole("dialog");
      await expect(modal).toBeVisible();
      expect(
        await modal.evaluate(
          (el) =>
            el.scrollWidth <= el.clientWidth &&
            el.getBoundingClientRect().height <= innerHeight,
        ),
      ).toBe(true);
      await submit(page).scrollIntoViewIfNeeded();
      await expect(submit(page)).toBeInViewport();
      await button(page, "Close application").click();
      await expect(modal).toHaveCount(0);
    }
    await page.setViewportSize({ width: 390, height: 730 });
    await page.getByLabel("Toggle navigation").press("Enter");
    await page.locator("header [aria-current]").click();
    await expect(page.getByLabel("Toggle navigation")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  }
});
