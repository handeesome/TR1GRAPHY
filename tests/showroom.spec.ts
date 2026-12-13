import { test, expect } from "@playwright/test";
import { series, url } from "../src/data/series";
import { themes, pcs } from "../src/data/studio";
import { existsSync } from "node:fs";
const local = existsSync(".local/sources.json");
for (const [width, height] of [
  [1440, 900],
  [1280, 800],
  [768, 1024],
  [390, 844],
]) {
  test("Studio review " + width, async ({ page }) => {
    test.setTimeout(300000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.setViewportSize({ width, height });
    async function shot(path: string, name: string) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(200);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images]
            .filter((im) => im.getClientRects().length)
            .map((im) => {
              im.loading = "eager";
              return im.decode();
            }),
        );
        await Promise.all(
          document
            .getAnimations()
            .filter((a) => a.effect?.getTiming().iterations !== Infinity)
            .map((a) => a.finished.catch(() => {})),
        );
      });
      if (path === "/") {
        for (const frame of page.frames().slice(1)) {
          await frame.waitForSelector("body > :not(script)", {
            state: "attached",
          });
          await frame.evaluate(() => document.fonts.ready);
        }
      }
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          path,
        )
        .toBeLessThanOrEqual(width + 1);
      await page.screenshot({
        path: "screenshots/studio/" + width + "/" + name + ".png",
        fullPage: ["showroom", "photography", "direction"].includes(name),
      });
    }
    await shot("/", "showroom");
    for (const t of themes) {
      await shot(t.href, t.id);
      await shot(url(t.id, "index"), t.id + "-index");
      for (const p of series)
        expect
          .soft(
            await page.locator('a[href="' + url(t.id, p.id) + '"]').count(),
            t.id + p.id,
          )
          .toBeGreaterThan(0);
      await shot(url(t.id, "P02"), t.id + "-detail");
      expect
        .soft(
          await page.locator('img[data-frame^="P02-"]:not(dialog img)').count(),
          t.id,
        )
        .toBeGreaterThanOrEqual(9);
    }
    for (const p of pcs) {
      await shot(p.href, p.id);
      for (let i = 0; i < 8; i++) {
        await page.locator('[data-pick="' + i + '"]').click();
        await expect(page.locator("[data-room]:visible")).toHaveCount(1);
        await expect(page.locator("[data-room]:not([hidden])")).toHaveAttribute(
          "data-room",
          series[i].id,
        );
        expect
          .soft(
            await page.evaluate(() => document.documentElement.scrollWidth),
            p.id + series[i].id,
          )
          .toBeLessThanOrEqual(width + 1);
      }
      await page.keyboard.press("ArrowRight");
      await expect(
        page.locator("[data-room]:not([hidden]) .enter"),
      ).toHaveAttribute("href", "/themes/t02/P01/");
      if (p.id === "PCS-03") await page.locator("[data-replay]").click();
      await page.locator('[data-step="-1"]').click();
      await expect(page.locator("[data-room]:not([hidden])")).toHaveAttribute(
        "data-room",
        "P08",
      );
    }
    for (const path of [
      "photography",
      "research",
      "compare",
      "interactions",
      "elements",
      "direction",
    ])
      await shot("/" + path + "/", path);
    expect(errors).toEqual([]);
  });
}
test("Notes, bookmarks, export and comparison", async ({ page }) => {
  await page.goto("/");
  await page.locator("[data-save=t01] [data-star]").click();
  await page.locator("[data-save=t01] [data-edit]").click();
  await page.locator("textarea").fill("保留期号");
  await page.locator("input[type=submit]").click();
  for (const [path, id] of [
    ["research", "R01"],
    ["elements", "E1"],
    ["interactions", "PCS-01"],
  ]) {
    await page.goto("/" + path + "/");
    await page.locator('[data-save="' + id + '"] [data-star]').click();
  }
  await page.goto("/direction/");
  await page.reload();
  await expect(page.locator("[data-choice]:visible")).toHaveCount(4);
  await expect(page.locator("[data-choice=t01] p")).toHaveText("保留期号");
  const download = page.waitForEvent("download");
  await page.locator("#export").click();
  const file = await download;
  const json = JSON.parse(
    (await import("node:fs")).readFileSync(await file.path(), "utf8"),
  );
  expect(json.entries).toHaveLength(4);
  await page.screenshot({ path: "screenshots/studio/direction-sample.png" });
  await page.goto("/compare/");
  await page.locator("#project").selectOption("P08");
  await page.getByLabel("Left theme").selectOption("t03");
  await page.locator("#device").selectOption("mobile");
  await expect(
    page
      .locator("iframe")
      .first()
      .contentFrame()
      .locator('img[data-frame="P08-1"]')
      .first(),
  ).toBeVisible();
  await expect(page.locator("iframe").last()).toHaveAttribute(
    "src",
    "/themes/t02/P08/",
  );
  await page.goto("/themes/t03/P08/");
  await page.locator('img[data-frame="P08-1"]').first().click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".viewer .paging span")).toHaveText("2 / 9");
  await page.keyboard.press("Escape");
  await expect(page.locator(".viewer")).toBeHidden();
  await page.locator(".escape summary").click();
  await page.locator('.escape a[href="/themes/t01/P08/"]').click();
  await expect(page).toHaveURL(/t01\/P08\//);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/interactions/project-colors/3/");
  await page.locator('[data-pick="1"]').click();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
test("All theme routes, source order and private originals", async ({
  request,
}) => {
  test.setTimeout(150000);
  for (const t of themes) {
    for (const v of ["home", "about", "index", ...series.map((p) => p.id)]) {
      const r = await request.get(url(t.id, v));
      expect(r.status(), t.id + " " + v).toBe(200);
      const body = await r.text();
      if (v.startsWith("P")) {
        const html = body.split("<dialog")[0];
        const ids = [...html.matchAll(/data-frame="(P\d\d-\d)"/g)].map(
          (m) => m[1],
        );
        expect
          .soft([...new Set(ids.filter((i) => i.startsWith(v)))], t.id + v)
          .toEqual(
            series.find((p) => p.id === v)!.photos.map((photo) => photo.id),
          );
      }
    }
  }
  expect((await request.get("/.local/sources.json")).status()).toBe(404);
  if (local)
    for (const s of series)
      for (const f of s.photos) {
        const r = await request.get("/prints/" + f.id + "-240.webp");
        expect(r.headers()["content-type"]).toBe("image/webp");
        expect((await r.body()).includes(Buffer.from("EXIF"))).toBe(false);
      }
});
