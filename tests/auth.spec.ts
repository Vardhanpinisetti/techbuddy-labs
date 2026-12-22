import { test, expect } from "@playwright/test";
test("auth layouts in both themes", async ({ page }) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const theme of ["dark", "light"]) {
    if (theme === "light") {
      await page.getByLabel("Light mode").click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    }
    for (const route of ["login", "signup", "forgot-password"]) {
      await page.goto("/" + route);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const width of [
        1440, 390, 320, 360, 375, 414, 480, 600, 768, 900, 960, 1024, 1100,
        1200, 1280, 1920,
      ]) {
        await page.setViewportSize({
          width,
          height:
            width === 390
              ? 844
              : width === 320
                ? 568
                : width === 1920
                  ? 1080
                  : 900,
        });
        if ([1440, 390].includes(width)) {
          await page.waitForTimeout(950);
          await page.screenshot({
            path:
              "screenshots/auth/" + route + "-" + theme + "-" + width + ".png",
            fullPage: true,
          });
        }
        const issues = await page.evaluate(() =>
          Array.from(
            document.querySelectorAll(
              ".auth-card,h1,.auth-card p,button,a,input,.auth-note",
            ),
          )
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return (
                r.left < -1 ||
                r.right > innerWidth + 1 ||
                el.scrollWidth > el.clientWidth + 3 ||
                r.bottom > document.documentElement.scrollHeight + 1
              );
            })
            .map((el) => el.outerHTML.slice(0, 80)),
        );
        expect.soft(issues, route + theme + width).toEqual([]);
        expect
          .soft(await page.evaluate(() => document.documentElement.scrollWidth))
          .toBe(width);
      }
    }
  }
  expect(errors).toEqual([]);
});
test("account navigation, validation, feedback and theme persistence", async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.goto("/");
  await page.locator("header").getByText("Log In").click();
  await expect(page).toHaveURL(/login$/);
  const submit = page.locator(".auth-submit");
  const field = (name: string) => page.locator('input[name="' + name + '"]');
  await submit.click();
  await expect(page.getByRole("alert")).toHaveCount(2);
  await field("email").fill("bad");
  await field("password").fill("sample");
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("valid email");
  await field("email").fill("example@example.com");
  await page.getByLabel("Remember Me").check();
  await page.getByLabel("Show password").click();
  await expect(field("password")).toHaveAttribute("type", "text");
  await page.getByLabel("Light mode").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(field("password")).toHaveValue("sample");
  await expect(page.getByLabel("Remember Me")).toBeChecked();
  await submit.click();
  await expect(submit).toBeDisabled();
  await expect(page.getByRole("status")).toContainText("still signed out");
  await page.getByText("Create Account", { exact: true }).click();
  await expect(page).toHaveURL(/signup$/);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.setViewportSize({ width: 320, height: 405 });
  await submit.click();
  await expect(page.getByRole("alert")).toHaveCount(4);
  await field("name").fill("Demo");
  await field("email").fill("demo@example.com");
  await field("password").fill("short");
  await expect(page.getByText(/Password strength/)).toBeVisible();
  await field("confirm").fill("different");
  await submit.click();
  await expect(page.getByText(/at least 8/)).toBeVisible();
  await expect(page.getByText(/do not match/)).toBeVisible();
  await page.getByLabel("Show confirm password").click();
  await expect(field("password")).toHaveAttribute("type", "password");
  await expect(field("confirm")).toHaveAttribute("type", "text");
  await field("password").fill("Example-1234");
  await field("confirm").fill("Example-1234");
  await submit.click();
  await expect(page.getByRole("status")).toContainText(
    "No account was created",
  );
  await page.getByRole("link", { name: "Log In", exact: true }).click();
  await page.getByText("Forgot Password?", { exact: true }).click();
  await expect(page).toHaveURL(/forgot-password$/);
  await expect(
    page.getByRole("heading", { name: "Forgot Your Password?" }),
  ).toBeVisible();
  await field("email").fill("invalid");
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("valid email");
  await field("email").fill("demo@example.com");
  await submit.click();
  await expect(page.getByRole("status")).toContainText("No email was sent");
  await page.getByText("Back to Log In").click();
  await expect(page).toHaveURL(/login$/);
  await page.getByText("Back to Home").click();
  await expect(page.locator("#home")).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([
    "theme",
  ]);
});

test("auth validation fits a short mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 320 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["signup", "login", "forgot-password"]) {
    await page.goto("/" + route);
    await page.locator('input[name="email"]').fill("bad");
    await page.locator(".auth-submit").click();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.locator("input[name=email]")).toHaveAccessibleName(
      "Email Address",
    );
    await expect(page.locator("html")).toHaveJSProperty("scrollWidth", 320);
    await page.locator(".auth-submit").scrollIntoViewIfNeeded();
    await expect(page.locator(".auth-submit")).toBeInViewport();
    await page.getByText("Back to Home").scrollIntoViewIfNeeded();
    await expect(page.getByText("Back to Home")).toBeInViewport();
  }
});
