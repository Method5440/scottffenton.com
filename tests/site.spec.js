import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("portfolio works at both widths", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("response", (res) => {
    if (!res.ok() && res.status() >= 400) errors.push(res.url());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Scott Fenton");
  await expect(page.locator("time")).not.toBeEmpty();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
  expect(
    await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links
          .filter((a) => !document.getElementById(a.hash.slice(1)))
          .map((a) => a.hash),
      ),
  ).toEqual([]);
  await expect(page.locator("a.email")).toHaveAttribute(
    "href",
    /^mailto:.+@.+/,
  );
  if (page.viewportSize().width < 761) await page.locator("#menu").click();
  await page.getByRole("navigation").getByText("Projects").click();
  await expect(page.locator(".card")).toHaveCount(3);
  for (const card of await page.locator(".card").all()) {
    await card.click();
    const modal = page.getByRole("dialog");
    await expect(modal.locator("h2")).toHaveText(
      await card.locator("strong").innerText(),
    );
    await expect(modal.locator("p").first()).not.toBeEmpty();
    await modal.getByRole("button", { name: "Close" }).click();
    await expect(modal).toBeHidden();
  }
  for (const dark of [false, true]) {
    if (dark) await page.locator("#theme").click();
    await expect(page.locator("html")).toHaveClass(dark ? "dark" : "");
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations.map((v) => [v.id, v.nodes[0].target])).toEqual([]);
  }
  expect(errors).toEqual([]);
});
