import { expect, test } from "@playwright/test";

test("设计参考切换视图后保留筛选、收藏和原站入口", async ({ page }) => {
  await page.route("https://**/*", (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Reference</p>" }),
  );
  await page.goto("/research/");
  const first = page.locator("#R01");
  const preview = page.getByRole("button", { name: "预览", exact: true });
  const list = page.getByRole("button", { name: "列表", exact: true });
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  await expect(first.locator(".thumb img, .thumb iframe")).toBeVisible();
  await list.click();
  await expect(page).toHaveURL(/view=list/);
  await page.reload();
  await expect(list).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".thumb img, .thumb iframe")).toHaveCount(0);
  await expect(first.locator(".thumb")).toBeHidden();
  await first.locator("[data-star]").click();
  await preview.focus();
  await page.keyboard.press("Enter");
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  await expect(first.locator(".thumb img, .thumb iframe")).toBeVisible();
  await expect(first.locator(".thumb")).toHaveAttribute("target", "_blank");
  await expect(first.locator("[data-star]")).toHaveAttribute("aria-pressed", "true");
  await page.getByLabel("按主题筛选").selectOption("t17");
  await expect(first).toBeHidden();
  await expect(page.locator("#R39 .thumb")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("按主题筛选")).toHaveValue("t17");
  await expect(preview).toHaveAttribute("aria-pressed", "true");
  await list.click();
  await expect(page.locator(".thumb iframe")).toHaveCount(0);
  await expect(page.locator("#R39 .thumb")).toBeHidden();
  await expect(first).toBeHidden();
  await page.getByLabel("按主题筛选").selectOption("");
  await expect(first.locator("[data-star]")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#R20 .go")).toHaveAttribute("href", "https://www.moma.org/collection/");
});
