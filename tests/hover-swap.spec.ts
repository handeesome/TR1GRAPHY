import { expect, test } from "@playwright/test";

const path = "/interactions/hover-swap/";

test("悬停只切换当前照片，移出复原，Tab 可预览", async ({ page }) => {
  await page.goto("/interactions/");
  await page.getByRole("link", { name: "悬停换图" }).click();
  await expect(page).toHaveURL(path);
  const buttons = page.locator("[data-swap]");
  const first = buttons.first();
  const second = buttons.nth(1);
  const alternate = first.locator("img").last();
  await expect(alternate).toHaveCSS("opacity", "0");
  const bounds = await first.boundingBox();
  await first.hover();
  await expect(alternate).toHaveCSS("opacity", "1");
  expect(await first.boundingBox()).toEqual(bounds);
  await second.hover();
  await expect(alternate).toHaveCSS("opacity", "0");
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await page.locator("figcaption").nth(1).hover();
  await expect(second).toHaveAttribute("aria-pressed", "false");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("[data-edit]").focus();
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await expect(alternate).toHaveCSS("transition-duration", "0s");
  await expect(alternate).toHaveCSS("opacity", "1");
  await page.keyboard.press("Escape");
  await expect(alternate).toHaveCSS("opacity", "0");
  await page.keyboard.press("Space");
  await expect(alternate).toHaveCSS("opacity", "1");
  await page.keyboard.press("Tab");
  await expect(alternate).toHaveCSS("opacity", "0");
  await expect(second).toHaveAttribute("aria-pressed", "true");
});

test.describe("触屏", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test("再次轻点复原", async ({ page }) => {
    await page.goto(path);
    const photo = page.locator("[data-swap]").first();
    await photo.tap();
    await expect(photo).toHaveAttribute("aria-pressed", "true");
    await photo.tap();
    await expect(photo).toHaveAttribute("aria-pressed", "false");
  });
});
