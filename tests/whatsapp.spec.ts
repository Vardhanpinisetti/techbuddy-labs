import { test, expect, devices } from "@playwright/test";

for (const mobile of [false, true]) {
  test(
    mobile
      ? "WhatsApp opens the mobile homepage"
      : "WhatsApp opens Web and supports keyboard use",
    async ({ browser, baseURL }) => {
      const context = await browser.newContext({
        baseURL,
        ...(mobile ? devices["Pixel 7"] : {}),
      });
      const page = await context.newPage();
      const expected = mobile
        ? "https://www.whatsapp.com/"
        : "https://web.whatsapp.com/";
      const requests: string[] = [];
      await context.route("https://**.whatsapp.com/**", (route) => {
        requests.push(route.request().url());
        return route.fulfill({
          status: 200,
          contentType: "text/html",
          body: "<title>Destination intercepted locally</title>",
        });
      });
      try {
        await page.goto("/");
        const link = page.getByRole("link", {
          name: "Chat with us on WhatsApp",
        });
        await expect(link).toHaveAttribute("href", expected);
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
        await expect(page.locator(".jy-welcome")).toBeVisible({
          timeout: 12000,
        });
        expect(requests).toEqual([]);
        const bounds = await link.boundingBox();
        const lumi = await page.locator(".jy-launch").boundingBox();
        const size = mobile ? 52 : 64;
        expect(bounds).toMatchObject({ width: size, height: size });
        expect(lumi).toMatchObject({ width: size, height: size, y: bounds!.y });
        expect(lumi!.x - bounds!.x - size).toBe(14);
        const welcome = await page.locator(".jy-welcome").boundingBox();
        expect(welcome!.y + welcome!.height).toBeLessThan(bounds!.y);
        if (!mobile) {
          await link.hover();
          await expect(page.locator(".wa-tooltip")).toBeVisible();
          await page.mouse.move(0, 0);
          await link.focus();
          await expect(page.locator(".wa-tooltip")).toBeVisible();
          await link.press("Escape");
          await expect(page.locator(".wa-tooltip")).toBeHidden();
        }
        const popupPromise = page.waitForEvent("popup");
        if (mobile) await link.tap();
        else await link.press("Enter");
        const popup = await popupPromise;
        await expect(popup).toHaveURL(expected);
        expect(requests).toContain(expected);
        await popup.close();
        await page.getByRole("button", { name: "Let's Chat" }).click();
        await expect(page.locator(".jy-panel")).toBeVisible();
        await expect(link).toHaveCount(0);
        await page.keyboard.press("Escape");
        await expect(link).toBeVisible();
        await page.getByLabel("Pause decorative motion").click();
        expect(
          await link
            .locator(".wa-icon")
            .evaluate((el) => getComputedStyle(el, "::before").animationName),
        ).toBe("none");
        await page.evaluate(() =>
          window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "instant",
          }),
        );
        expect(await link.boundingBox()).toEqual(bounds);
      } finally {
        await context.close();
      }
    },
  );
}
