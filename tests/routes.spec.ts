import { test, expect } from "@playwright/test";

const pages = ["About", "Services", "Academy", "Careers"];
const headingFor = (name: string) =>
  name === "About"
    ? "From Vision to Reality"
    : name === "Careers"
      ? "Build Your Future With Us"
      : name === "Services"
        ? "Technology That Moves You Forward"
        : name === "Academy"
          ? "Dive Into Your Future"
          : name;
const accounts = ["login", "signup", "forgot-password"];
const widths = [
  320, 375, 390, 480, 600, 768, 900, 960, 1024, 1100, 1200, 1280, 1440, 1920,
];

test("direct routes, reload, theme and responsive shared layouts", async ({
  page,
}) => {
  test.setTimeout(300000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.getByLabel("Light mode").click();
    for (const route of [
      "",
      ...pages.map((s) => s.toLowerCase()),
      ...accounts,
      "lost/unknown",
    ]) {
      await page.goto("/" + route);
      await page.locator("h1").waitFor();
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready);
      const auth = accounts.includes(route);
      for (const selector of ["header", "footer"])
        await expect(page.locator(selector)).toHaveCount(auth ? 0 : 1);
      const title = pages.find((t) => t.toLowerCase() === route);
      if (title) {
        await expect(page.locator("h1")).toHaveText(headingFor(title));
        await expect(page).toHaveTitle(title + " | TechBuddy Labs");
        await expect(page.locator("header [aria-current]")).toHaveText(title);
      }
      if (route === "lost/unknown") {
        await expect(page.locator("h1")).toHaveText("Lost at Sea?");
        await expect(page.locator("header [aria-current]")).toHaveCount(0);
      }
      for (const width of widths) {
        await page.setViewportSize({ width, height: width < 500 ? 700 : 900 });
        const problems = await page.evaluate(() => {
          const issues: string[] = [];
          if (document.documentElement.scrollWidth > innerWidth)
            issues.push("overflow");
          for (const selector of ["header", "footer"]) {
            const items = [
              ...document.querySelectorAll(
                selector + " :is(a,button,.social,small)",
              ),
            ].filter((e) => e.checkVisibility({ visibilityProperty: true }));
            const boxes = items.map((e) => e.getBoundingClientRect());
            boxes.forEach((a, i) => {
              if (
                a.left < -1 ||
                a.right > innerWidth + 1 ||
                items[i].scrollWidth > items[i].clientWidth + 2
              )
                issues.push(selector + " clipped " + items[i].textContent);
              if (
                boxes
                  .slice(i + 1)
                  .some(
                    (b) =>
                      a.left < b.right - 1 &&
                      a.right > b.left + 1 &&
                      a.top < b.bottom - 1 &&
                      a.bottom > b.top + 1,
                  )
              )
                issues.push(selector + " overlap " + items[i].textContent);
            });
          }
          return issues;
        });
        expect.soft(problems, theme + " " + route + " " + width).toEqual([]);
      }
    }
  }
  expect(errors).toEqual([]);
});

test("public links, history, footer, anchors and error recovery", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  const footer = page.getByRole("navigation", { name: "Footer" });
  await expect(footer.getByRole("link")).toHaveText([
    "Home",
    ...pages,
    "Contact",
  ]);
  await page.getByLabel("Light mode").click();
  for (const name of pages) {
    await nav.getByText(name, { exact: true }).click();
    await expect(page.locator("h1")).toHaveText(headingFor(name));
    await expect(page.locator("h1")).toBeFocused();
    await expect(nav.locator("[aria-current]")).toHaveText(name);
  }
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("Dive Into Your Future");
  await page.goForward();
  await expect(page.locator("h1")).toHaveText(headingFor("Careers"));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await footer.getByText("Contact").click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator("#contact h2")).toBeInViewport();
  await expect(nav.locator("[aria-current]")).toHaveText("Contact");
  await nav.getByText("Home").click();
  await page.getByRole("link", { name: "Our Services" }).click();
  await expect(page.locator("#services h2")).toBeInViewport();
  await expect(page).toHaveURL(/#services$/);
  await footer.getByText("About").click();
  await page
    .getByText("Get Started", { exact: true })
    .filter({ visible: true })
    .click();
  await expect(page.locator("#contact h2")).toBeInViewport();
  await page.goto("/missing");
  await page.getByText("Explore Services").click();
  await expect(page.locator("h1")).toHaveText(headingFor("Services"));
  await page.goBack();
  await page.getByText("Back to Home").click();
  await expect(page.locator("#home")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
