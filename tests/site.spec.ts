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
    for (const width of [1440, 390, 320, 375, 768, 1024, 1280, 1920]) {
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
