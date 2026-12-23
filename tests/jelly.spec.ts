import { test, expect, type Page } from "@playwright/test";
const ask = (p: Page) => p.getByRole("button", { name: "Ask Lumi AI" });
const panel = (p: Page) => p.getByRole("dialog", { name: "Lumi AI" });
async function open(p: Page) {
  await ask(p).click();
  await expect(panel(p)).toBeVisible();
}
async function send(p: Page, text: string) {
  const input = p.getByLabel("Message Lumi AI");
  await input.fill(text);
  await input.press("Enter");
  await expect(panel(p).getByRole("status")).toBeHidden();
}
test("Lumi greets once, supports the keyboard, theme, pause and dismissal", async ({
  page: p,
}) => {
  await p.goto("/");
  const dismiss = p.getByLabel("Dismiss greeting");
  await expect(dismiss).toBeVisible({ timeout: 10000 });
  await dismiss.click();
  await expect(ask(p)).toBeFocused();
  await p.getByLabel("Pause decorative motion").click();
  await expect(ask(p).locator(".jy-avatar")).toHaveCSS(
    "animation-name",
    "none",
  );
  await p.getByLabel("Light mode").click();
  await expect(ask(p).locator(".jy-avatar")).toHaveCSS(
    "background-image",
    /light.webp/,
  );
  await ask(p).press("Enter");
  await expect(p.getByLabel("Message Lumi AI")).toBeFocused();
  await p.keyboard.press("Escape");
  await expect(ask(p)).toBeFocused();
  await p.reload();
  await expect(ask(p)).toBeVisible();
  await expect(dismiss).toBeHidden();
  expect(
    await p.evaluate(() => sessionStorage.getItem("jellish.welcome.handled")),
  ).toBe("1");
  await p.goto("/login");
  await expect(p.locator("h1")).toBeVisible();
  await expect(ask(p)).toHaveCount(0);
});
test("Lumi recommendations, routes, history, reset and privacy", async ({
  page: p,
}) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto("/services");
  await open(p);
  await panel(p).getByText("I want to automate my business").click();
  await panel(p).getByRole("link", { name: "Explore AI & Automation" }).click();
  await expect(p.getByRole("tab", { selected: true })).toContainText(
    "AI & Automation",
  );
  await open(p);
  await send(p, "beginner courses");
  await expect(panel(p)).toContainText("Modern Web Development");
  await panel(p).getByRole("link", { name: "Explore Academy" }).click();
  await expect(p.locator("h1")).toContainText("Future");
  await open(p);
  await expect(panel(p)).toContainText("beginner courses");
  await send(p, "careers");
  await expect(panel(p)).toContainText("Demo roles only");
  await send(p, "Python");
  await expect(panel(p).locator(".jy-text").last()).toContainText(
    "AI & Automation Intern",
  );
  await panel(p).getByRole("link", { name: "Careers" }).last().click();
  await expect(p.locator("h1")).toContainText("Future With Us");
  await open(p);
  await panel(p).getByLabel("Clear conversation").click();
  await expect(panel(p)).not.toContainText("Python");
  await send(p, "Where is Saturn?");
  await expect(panel(p)).toContainText("couldn’t match");
  await send(p, "sample@example.test");
  await expect(panel(p).getByRole("alert")).toBeVisible();
  await expect(panel(p)).not.toContainText("sample@example.test");
});
test("Lumi changes suggestions and skill context with the page", async ({
  page: p,
}) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto("/academy/");
  await open(p);
  await send(p, "React");
  await expect(panel(p)).toContainText("React & TypeScript");
  await p.keyboard.press("Escape");
  await p.locator("footer").getByText("Careers", { exact: true }).click();
  await expect(p.locator("h1")).toContainText("Future With Us");
  await open(p);
  await expect(panel(p).getByText("How can I apply?")).toBeVisible();
  await send(p, "Python");
  await expect(panel(p)).toContainText("AI & Automation Intern");
  await expect(panel(p)).toContainText("React & TypeScript");
});
test("Lumi confirms a brief before appending it to the draft", async ({
  page: p,
}) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto("/");
  await p.locator("#message").fill("Keep this draft");
  await p.evaluate(() => window.scrollTo(0, 0));
  await open(p);
  await panel(p).getByText("I want to start a project").click();
  await panel(p).getByText("Website", { exact: true }).click();
  await expect(panel(p)).toContainText("Describe the main requirements");
  await send(p, "A searchable library");
  await expect(panel(p)).toContainText("When would you like it ready?");
  await send(p, "Next quarter");
  await expect(p.locator("#message")).toHaveValue("Keep this draft");
  await panel(p).getByText("Add to contact draft").click();
  await expect(p.locator("#message")).toHaveValue(
    /Keep this draft[\s\S]+A searchable library[\s\S]+Next quarter/,
  );
  await expect(p.locator("#subject")).toHaveValue("Project enquiry");
  await expect(p.locator("#contact")).toBeInViewport();
});
test("Lumi reflows across compact and tablet viewports", async ({
  page: p,
}) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.goto("/academy/");
  for (const width of [320, 390, 768]) {
    await p.setViewportSize({ width, height: 620 });
    await open(p);
    await expect(
      panel(p).getByText("How does learning progress work?"),
    ).toBeVisible();
    await p.setViewportSize({ width, height: 350 });
    await expect(p.getByLabel("Message Lumi AI")).toBeInViewport();
    expect(await panel(p).evaluate((e) => e.scrollWidth - e.clientWidth)).toBe(
      0,
    );
    await p.keyboard.press("Escape");
    await expect(ask(p)).toBeFocused();
    await p.getByLabel("Light mode").click();
  }
});

test("Welcome persists through scrolling and opens by keyboard without auto-opening", async ({
  page: p,
}) => {
  await p.goto("/about/");
  const welcome = p.getByLabel("Lumi AI welcome");
  await expect(ask(p)).toBeVisible();
  await expect(welcome).toHaveCount(0);
  await expect(welcome).toBeVisible({ timeout: 12000 });
  await expect(ask(p)).toHaveAttribute("title", "Lumi AI — Your Digital Buddy");
  await expect(welcome.locator("strong")).toHaveText("Lumi AI");
  await expect(welcome.locator("p")).toHaveText([
    "Hi there! 👋",
    "I'm Lumi, your digital buddy at TechBuddy Labs.",
    "How can I help you today?",
  ]);
  await expect(panel(p)).toHaveCount(0);
  expect(
    await p.evaluate(() => sessionStorage.getItem("jellish.welcome.handled")),
  ).toBeNull();
  // Measure the settled layout after the welcome bounce and typing finish.
  await expect(welcome.locator(".jy-copy span").last()).toHaveCSS(
    "opacity",
    "1",
  );
  const gap = await welcome.evaluate((bubble) => {
    const launcher = document.querySelector(".jy-launch")!;
    return (
      launcher.getBoundingClientRect().top -
      bubble.getBoundingClientRect().bottom
    );
  });
  expect(gap).toBeGreaterThan(0);
  await p.evaluate(() => window.scrollBy(0, 180));
  await p.getByLabel("Pause decorative motion").click();
  await expect(welcome.locator("span").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await p.getByLabel("Light mode").click();
  await expect(welcome).toBeVisible();
  await welcome.getByRole("button", { name: "Let's Chat" }).press("Enter");
  await expect(panel(p)).toBeVisible();
  await expect(panel(p)).toHaveAccessibleName("Lumi AI Your Digital Buddy");
  await expect(p.getByPlaceholder("Ask Lumi anything...")).toBeFocused();
  await expect(panel(p)).toContainText("Hi, I’m Lumi!");
  await panel(p).getByText("I'm looking for a course").click();
  await expect(panel(p).getByRole("status")).toHaveText("Lumi is thinking...");
  await expect(panel(p)).toContainText("Modern Web Development");
  await p.keyboard.press("Escape");
  await expect(ask(p)).toBeFocused();
  await expect(welcome).toHaveCount(0);
});

test("Unanswered greetings survive reloads and dismissal survives navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/services/");
  await page.evaluate(() => sessionStorage.setItem("jelly.greeted", "1"));
  await page.reload();
  const welcome = page.getByLabel("Lumi AI welcome");
  await expect(welcome).toBeVisible({ timeout: 12000 });
  await page.reload();
  await expect(welcome).toBeVisible({ timeout: 12000 });
  await page.locator("header").getByRole("link", { name: "Academy" }).click();
  await expect(page.locator("h1")).toContainText("Future");
  await expect(welcome).toBeVisible();
  await page.getByLabel("Dismiss greeting").click();
  await expect(ask(page)).toBeVisible();
  await page.reload();
  await expect(ask(page)).toBeVisible();
  await page.waitForTimeout(4000);
  await expect(welcome).toHaveCount(0);
  await page.goto("/careers/?resetWelcome");
  await expect(welcome).toBeVisible({ timeout: 12000 });
});

test("Lumi dock and launcher stay fixed during rapid scroll reversals", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  await expect(ask(page)).toBeVisible();
  const dock = page.locator(".jy-dock");
  await expect(dock).toHaveCSS("position", "fixed");
  const checkPosition = async () => {
    const result = await dock.evaluate(async (dock) => {
      const launcher = dock.querySelector("button.jy-launch")!;
      const footer = document.querySelector("footer")!;
      const end = document.documentElement.scrollHeight - innerHeight;
      let maxError = 0;
      let reachedFooter = false;
      for (const fraction of [0, 0.1, 0.25, 0.5, 1, 0.33, 0.95, 0, 1]) {
        window.scrollTo({ top: end * fraction, behavior: "instant" });
        for (let i = 0; i < 4; i++) {
          await new Promise(requestAnimationFrame);
          reachedFooter ||=
            footer.getBoundingClientRect().bottom <= innerHeight + 1;
          for (const node of [dock, launcher]) {
            const r = node.getBoundingClientRect();
            maxError = Math.max(
              maxError,
              Math.abs(innerWidth - r.right - 18),
              Math.abs(innerHeight - r.bottom - 18),
            );
          }
        }
      }
      return { maxError, reachedFooter };
    });
    expect(result.reachedFooter).toBe(true);
    expect(result.maxError).toBeLessThan(1);
  };
  await expect(page.getByLabel("Lumi AI welcome")).toBeVisible({
    timeout: 12000,
  });
  await checkPosition();
  await page.getByLabel("Dismiss greeting").click();
  await checkPosition();
  await expect(
    page.getByRole("link", { name: "Terms of Service" }),
  ).toBeInViewport();
  await page.getByRole("link", { name: "Terms of Service" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Terms of Service" }),
  ).toBeVisible();
});
