import { test, expect } from "@playwright/test";
import { existsSync } from "node:fs";
const sizes = [
  [1440, 900],
  [1280, 800],
  [768, 1024],
  [390, 844],
];
const pages = ["index", "h01", "h02", "h03", "h04", "t01", "o01"];
for (const [width, height] of sizes) {
  test("Review at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.setViewportSize({ width, height });
    const shot = async (name: string) =>
      page.screenshot({
        path: "screenshots/" + width + "/" + name + ".png",
        fullPage: true,
      });
    for (const name of pages) {
      await page.goto(name === "index" ? "/studies/" : "/lab/" + name + "/");
      // Let Vite finish any first-visit dependency refresh before collecting frames.
      if (name === "index") await page.waitForLoadState("networkidle");
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map((im) => im.decode()));
        await Promise.all(
          document
            .getAnimations()
            .filter((a) => a instanceof CSSAnimation)
            .map((a) => a.finished),
        );
      });
      if (existsSync(".local/selection.json")) {
        expect(
          await page
            .locator("main img")
            .evaluateAll((els) =>
              els.every((im) =>
                (im as HTMLImageElement).currentSrc.includes("/prints/"),
              ),
            ),
        ).toBeTruthy();
      }
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          name,
        )
        .toBeLessThanOrEqual(width);
      if (name === "o01") {
        await page.locator("#replay").click();
        for (const [state, time] of [
          ["cover", 120],
          ["turn", 610],
          ["open", 1800],
        ] as const) {
          const count = await page.evaluate((t) => {
            const animations = document
              .getAnimations()
              .filter((a) => a.effect?.getTiming().duration === 1800);
            for (const a of animations) {
              a.pause();
              a.currentTime = t;
            }
            return animations.length;
          }, time);
          expect(count).toBeGreaterThan(2);
          await shot(name + "-" + state);
        }
      } else await shot(name);
      if (name !== "index") {
        await page.locator("#preview").click();
        await expect(page.locator(".toolbar")).toBeHidden();
        if (name === "o01") {
          expect(
            await page.evaluate(() =>
              document.getAnimations().some((a) => a.playState === "running"),
            ),
          ).toBe(true);
        }
        expect
          .soft(
            await page.evaluate(() => document.documentElement.scrollWidth),
            name + " clean",
          )
          .toBeLessThanOrEqual(width);
        await page.keyboard.press("Escape");
        await expect(page.locator("#preview")).toBeFocused();
      }
    }
    expect(errors).toEqual([]);
  });
}
test("Catalogue and controls", async ({ page }) => {
  await page.goto("/studies/");
  await page.getByLabel("List view").click();
  await expect(page.locator(".list .entry")).toHaveCount(3);
  await page.getByLabel("Grid view").click();
  await page.locator("#info").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".entry").first().click();
  await expect(page).toHaveURL(/h01\/$/);
  await page.waitForLoadState("domcontentloaded");
  await page.getByLabel("Next photograph").click();
  await expect(page.locator(".stepper b")).toHaveText("02");
  await page.getByLabel("Previous photograph").click();
  await page.getByText("H04", { exact: true }).click();
  await expect(page).toHaveURL(/h04\/$/);
  await page.waitForLoadState("domcontentloaded");
  await page.locator("#notes").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByLabel("Design Lab index").click();
  await page.goto("/studies/");
  await page.locator(".entry").last().click();
  await page.getByLabel("Paper").selectOption("#fafafa");
  await expect(page.locator("article")).toHaveCSS(
    "background-color",
    "rgb(250, 250, 250)",
  );
  await page.getByLabel("Pairing").selectOption("modern");
  await expect(page.locator("article")).toHaveAttribute("data-pair", "modern");
  await page.getByRole("slider").press("End");
  await expect(page.locator("output")).toHaveText("16%");
  await page.getByText("Reset").click();
  await expect(page.locator("output")).toHaveText("9%");
  await page.goto("/lab/o01/");
  await page.getByLabel("Opening duration").selectOption("3000");
  await page.locator("#replay").click();
  expect(
    await page.evaluate(() =>
      document
        .getAnimations()
        .some((a) => a.effect?.getTiming().duration === 3000),
    ),
  ).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#replay")).toBeDisabled();
  await expect(page.locator("h1")).toHaveCSS("opacity", "1");
});
test("Private inputs stay outside the dev server", async ({ request }) => {
  for (const url of [
    "/.local/selection.json",
    "/screenshots/1440/index.png",
    "/references/social-archive/",
  ]) {
    expect((await request.get(url)).status()).toBe(404);
  }
  if (existsSync(".local/selection.json")) {
    const response = await request.get("/prints/01-480.webp");
    expect(response.headers()["content-type"]).toBe("image/webp");
    const data = await response.body();
    expect(data.includes(Buffer.from("EXIF"))).toBe(false);
  }
});
