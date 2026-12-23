import { test, expect } from "@playwright/test";
import { information } from "../src/data/information";

test("All seven guides are reachable from the footer and Lumi", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const [name, path] of information) {
    const footer = page.getByRole("navigation", { name: "Help and policies" });
    await footer.getByRole("link", { name, exact: true }).click();
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page).toHaveTitle(name + " | TechBuddy Labs");
    await page.getByLabel("Ask Lumi AI").click();
    const input = page.getByLabel("Message Lumi AI");
    await input.fill(name);
    await input.press("Enter");
    await expect(
      page.locator(".jy-panel").getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", path);
    await page.keyboard.press("Escape");
  }
});
test("Help search, keyboard disclosure, no results and offline recovery", async ({
  page,
  context,
}) => {
  await page.goto("/help/");
  const input = page.getByRole("searchbox", { name: "Search help" });
  await input.fill(" aCAdEmY ");
  await expect(page.locator(".sv-faq button")).toHaveCount(1);
  await page.locator(".sv-faq button").press("Enter");
  await expect(page.locator(".sv-faq button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await input.fill("nothing-matches-this");
  await expect(page.getByText(/No matching answers/)).toBeVisible();
  await page.getByText("Clear search").click();
  await expect(page.locator(".sv-faq button")).toHaveCount(7);
  await context.setOffline(true);
  await expect(page.getByRole("alert")).toContainText("offline");
  await context.setOffline(false);
  await expect(page.locator(".connection-note")).toHaveCount(0);
});
test("A failed lazy page load exposes a safe recovery action", async ({
  page,
}) => {
  await page.route("**/pages/Information.tsx*", (route) => route.abort());
  await page.goto("/help/");
  await expect(
    page.getByRole("heading", { name: "Unexpected error" }),
  ).toBeVisible();
  await page.unrouteAll();
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.locator("h1")).toHaveText("Help Center");
});
