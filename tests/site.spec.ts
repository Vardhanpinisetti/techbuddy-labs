import { test, expect } from "@playwright/test";
test("responsive layouts", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  for (const theme of ["dark", "light"]) {
    if (theme === "light") {
      await page.getByLabel("Light mode").click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await page.waitForTimeout(950);
    }
    for (const width of [
      1440, 390, 320, 360, 375, 414, 480, 600, 768, 900, 960, 1024, 1100, 1200,
      1280, 1920,
    ]) {
      await page.setViewportSize({ width, height: width > 1024 ? 900 : 844 });
      await page.locator("h1").waitFor();
      if (width <= 390)
        expect(
          await page.evaluate(
            () =>
              document.querySelector(".scene.day")!.getBoundingClientRect()
                .bottom <=
              document.querySelector("#services")!.getBoundingClientRect().top +
                1,
          ),
        ).toBeTruthy();
      await page.evaluate(() => document.fonts.ready);
      const header = page.locator("header");
      await expect(header.getByLabel("Toggle navigation")).toBeVisible({
        visible: width <= 960,
      });
      const overlaps = await header.evaluate((el) => {
        const boxes = [...el.querySelectorAll("a,button")]
          .filter((item) => item.checkVisibility({ visibilityProperty: true }))
          .map((item) => item.getBoundingClientRect())
          .sort((a, b) => a.left - b.left);
        return boxes.some((box, i) => i > 0 && box.left < boxes[i - 1].right);
      });
      expect.soft(overlaps, theme + width + " header").toBe(false);
      const cards = page.locator(".card");
      await expect(cards).toHaveCount(5);
      const layout = await cards.evaluateAll((els) =>
        els.map((el) => {
          const box = el.getBoundingClientRect();
          const title = el.querySelector("h3")!.getBoundingClientRect();
          const art = el.querySelector(".art")!.getBoundingClientRect();
          const arrow = el.querySelector("span")!.getBoundingClientRect();
          return {
            height: Math.round(box.height),
            heading: Math.round(title.top - box.top),
            row: (el.parentElement as HTMLElement).offsetTop,
            fits:
              art.bottom <= title.top + 1 &&
              el.querySelector("p")!.getBoundingClientRect().bottom <
                arrow.top + 1,
          };
        }),
      );
      expect
        .soft(
          layout.every((c) => c.fits),
          theme + width + " card spacing",
        )
        .toBe(true);
      expect.soft(new Set(layout.map((c) => c.height)).size).toBe(1);
      expect.soft(new Set(layout.map((c) => c.heading)).size).toBe(1);
      expect
        .soft(new Set(layout.map((c) => c.row)).size)
        .toBe(width >= 1200 ? 1 : width > 740 ? 2 : 5);
      if ([390, 1440].includes(width)) {
        for (const el of await page.locator("section,form,.card").all()) {
          await el.evaluate((e) =>
            e.scrollIntoView({ behavior: "instant", block: "center" }),
          );
          await page.waitForTimeout(180);
          if (await el.evaluate((e) => e.tagName === "FORM"))
            await expect(el).toHaveCSS("opacity", "1", { timeout: 15000 });
        }
        await page
          .locator(".art img")
          .evaluateAll((imgs) =>
            Promise.all(imgs.map((i) => (i as HTMLImageElement).decode())),
          );
        await expect(
          page.locator(".art ." + (theme === "dark" ? "night" : "day")).first(),
        ).toHaveCSS("opacity", "1");
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(1200);
        await page.screenshot({
          path: "screenshots/" + theme + "-" + width + ".png",
          fullPage: true,
        });
      }
      expect
        .soft(await page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width);
      const outside = await page
        .locator("h1 span,h2,h3,button,input,textarea,.values,.card,.metrics")
        .evaluateAll((els) =>
          els
            .filter((e) => {
              const b = e.getBoundingClientRect();
              return (
                b.left < -1 ||
                b.right > innerWidth + 1 ||
                e.scrollWidth > e.clientWidth + 4
              );
            })
            .map((e) => e.textContent),
        );
      expect.soft(outside, theme + String(width)).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});
test("menu, theme, inquiry", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByLabel("Light mode").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "screenshots/light.png" });
  await page.getByLabel("Toggle navigation").click();
  await page.locator("header").getByText("Services", { exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await page.goBack();
  await page.getByRole("link", { name: "Our Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await page.getByRole("link", { name: /AI & Automation/ }).click();
  await expect(page.locator("#subject")).toHaveValue("AI & Automation");
  await page.getByText("Send Message").click();
  await expect(page.getByRole("alert")).toHaveCount(3);
  await page.locator("#name").fill("Demo");
  await page.locator("#message").fill("Test");
  await page.locator("#email").fill("bad");
  const y = await page.evaluate(() => scrollY);
  await page.getByLabel("Light mode").press("Space");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await expect(page.locator("#message")).toHaveValue("Test");
  await page.getByText("Send Message").click();
  await expect(page.getByRole("alert")).toHaveText(
    "Enter a valid email address.",
  );
  await page.locator("#email").fill("test@example.com");
  await page.getByText("Send Message").click();
  await expect(page.locator("form button")).toBeDisabled();
  await expect(page.getByRole("status")).toContainText("No email was sent");
});

test("desktop card interaction and in-place theme change", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const chip = page.locator(".card").nth(1);
  await chip.evaluate((e) =>
    e.scrollIntoView({ block: "center", behavior: "instant" }),
  );
  await page.waitForTimeout(1100);
  await chip.hover();
  await expect(chip).toHaveCSS("border-color", "rgb(255, 146, 46)");
  await expect(chip).not.toHaveCSS("transform", "none");
  await page.mouse.move(1, 1);
  await chip.focus();
  await page.keyboard.press("Tab");
  const design = page.locator(".card").nth(2);
  await expect(design).toBeFocused();
  await expect(design).toHaveCSS("border-color", "rgb(255, 146, 46)");
  const position = await page.evaluate(() => scrollY);
  await page.getByLabel("Light mode").click();
  await expect(page.locator(".ui-ux-design .day")).toHaveCSS("opacity", "1");
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => scrollY)).toBe(position);
  await design.press("Enter");
  await expect(page.locator("#subject")).toHaveValue("UI/UX Design");
});

test("only the pointed card lights up in each theme", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const cards = page.locator(".card");
  await cards
    .first()
    .evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "center" }),
    );
  await page.waitForTimeout(1250);
  const states = () =>
    cards.evaluateAll((els) =>
      els.map((el) => {
        const style = getComputedStyle(el);
        return {
          border: style.borderColor,
          shadow: style.boxShadow,
          arrow: getComputedStyle(el.querySelector("span")!).backgroundColor,
          reflection: getComputedStyle(el, "::before").opacity,
        };
      }),
    );
  for (const mode of ["dark", "light"]) {
    if (mode === "light") {
      await page.getByLabel("Light mode").click();
      await page.waitForTimeout(950);
    }
    const row = (await page.locator(".cards").boundingBox())!;
    const capture = (state: string) =>
      page.screenshot({
        path: "screenshots/services-" + mode + "-" + state + ".png",
        clip: {
          x: row.x - 30,
          y: row.y - 35,
          width: row.width + 60,
          height: row.height + 65,
        },
      });
    await capture("neutral");
    const neutral = (await states())[0];
    expect(neutral.reflection).toBe("0");
    expect(await states()).toEqual(Array(5).fill(neutral));
    const orange = mode === "light" ? "rgb(255, 105, 0)" : "rgb(255, 146, 46)";
    for (let i = 0; i < 5; i++) {
      const card = cards.nth(i);
      await card.hover({ position: { x: 32, y: 70 } });
      const spot = () =>
        card.evaluate((el) => getComputedStyle(el, "::before").backgroundImage);
      const first = await spot();
      await card.hover({ position: { x: 160, y: 180 } });
      expect(await spot()).not.toBe(first);
      await page.waitForTimeout(560);
      if (i === 1) await capture("hover");
      const current = await states();
      expect(current[i]).toMatchObject({
        border: orange,
        arrow: orange,
        reflection: "1",
      });
      expect(current.filter((_, j) => j !== i)).toEqual(Array(4).fill(neutral));
    }
    await page.mouse.move(2, 2);
    await expect.poll(states).toEqual(Array(5).fill(neutral));
  }
});
test("touch does not latch the service glow", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await page.goto("/");
  const card = page.locator(".card").first();
  await card.tap();
  await expect(page.locator("#subject")).toHaveValue("Web Development");
  await card.scrollIntoViewIfNeeded();
  expect(
    await card.evaluate((el) => getComputedStyle(el, "::before").opacity),
  ).toBe("0");
  await page.close();
});

test("mobile disclosure supports keyboard, outside clicks and resizing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByLabel("Toggle navigation");
  const nav = page.locator("#navigation");
  const links = nav.getByRole("link");
  await expect(trigger).toHaveAttribute("aria-controls", "navigation");
  for (const key of ["Enter", "Space"]) {
    await trigger.press(key);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(links.first()).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(trigger).toBeFocused();
    for (const name of [
      "Home",
      "About",
      "Services",
      "Academy",
      "Careers",
      "Contact",
      "Log In",
      "Get Started",
    ]) {
      await page.keyboard.press("Tab");
      const link = nav.getByRole("link", { name, exact: true });
      await expect(link).toBeFocused();
      await expect(link).toHaveCSS("outline-style", "solid");
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("Tab");
    await expect(page.getByLabel("Light mode")).toBeFocused();
    if (key === "Enter") await page.getByLabel("Light mode").press("Space");
  }
  await trigger.click();
  await expect(nav).toBeVisible();
  await page.mouse.click(5, 500);
  await expect(nav).toBeHidden();
  await trigger.click();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toBeVisible();
  await page.setViewportSize({ width: 320, height: 260 });
  await expect(nav).toBeHidden();
  await trigger.press("Space");
  await expect(links.first()).toBeFocused();
  for (let i = 0; i < 7; i++) await page.keyboard.press("Tab");
  await expect(links.last()).toBeInViewport();
  await nav.getByText("Services").click();
  await expect(nav).toBeHidden();
  await expect(page).toHaveURL(/\/services$/);
});

test("service selection clears only subject errors and stale confirmation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const send = page.getByRole("button", { name: "Send Message" });
  const subject = page.locator("#subject");
  await send.click();
  await expect(page.getByRole("alert")).toHaveCount(4);
  await page.locator("#name").fill("Demo");
  await page.getByRole("link", { name: /Web Development/ }).click();
  await expect(subject).toHaveValue("Web Development");
  await expect(subject).toHaveAttribute("aria-invalid", "false");
  await expect(page.locator("#subject-error")).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(2);
  await page.getByLabel("Light mode").click();
  await expect(page.locator("#name")).toHaveValue("Demo");
  await page.locator("#message").fill("Project inquiry");
  await page.locator("#email").fill("demo@example.com");
  await send.click();
  await expect(page.getByRole("status")).toContainText("Demo complete");
  await page.getByRole("link", { name: /Digital Solutions/ }).click();
  await expect(subject).toHaveValue("Digital Solutions");
  await expect(page.getByRole("status")).toContainText("Demo only");
  await expect(page.locator("#message")).toHaveValue("Project inquiry");
});
