import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "@playwright/test";

const pageUrl = pathToFileURL(resolve("src/index.html")).href;

test.beforeEach(async ({ page }) => {
  await page.goto(pageUrl);
});

for (const tag of ["h1", "h2", "h3", "p"]) {
  test(`Страница профиля содержит тег ${tag}`, async ({ page }) => {
    await expect(page.locator(tag).first()).toBeAttached();
  });
}

for (const tag of ["strong", "em", "mark"]) {
  test(`Тег ${tag} видим и содержит текст`, async ({ page }) => {
    const element = page
      .locator(tag)
      .filter({ hasText: /\S/, visible: true })
      .first();
    await expect(element).toBeVisible();
  });
}

test("Тег abbr содержит аббревиатуру и расшифровку", async ({ page }) => {
  const abbreviation = page
    .locator("abbr[title]")
    .filter({ hasText: /\S/, visible: true })
    .first();
  await expect(abbreviation).toBeVisible();
  await expect(abbreviation).toHaveAttribute("title", /\S/);
});

test("Тег code видим и содержит фрагмент кода", async ({ page }) => {
  const code = page
    .locator("code")
    .filter({ hasText: /\S/, visible: true })
    .first();
  await expect(code).toBeVisible();
});
