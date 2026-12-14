import { test, expect } from "@playwright/test";

test("The new showroom edits, collection and comparison keep the selected theme", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("article[data-views]");
  await expect(cards).toHaveCount(12);
  await expect(cards.locator("h2")).toHaveText([
    "日式杂志排版",
    "海报墙",
    "摄影专著",
    "字体主导作品集",
    "瑞士国际主义",
    "视觉图集",
    "独立摄影志",
    "展览视觉识别",
    "视觉目录",
    "当代画廊",
    "影像日记",
    "互动展览",
  ]);
  await expect(page.locator("#selection option")).toHaveText([
    "首页",
    "摄影随笔 01",
    "摄影随笔 02",
  ]);
  await expect(page.getByRole("link", { name: "比较主题" })).toBeVisible();
  await page.selectOption("#selection", "1");
  for (const id of ["t07", "t08", "t11", "t14", "t17", "t18"]) {
    const card = cards.filter({ has: page.locator("[data-save=" + id + "]") });
    const href = await card.locator(".thumb").getAttribute("href");
    expect(href).toMatch(new RegExp("^/themes/" + id + "/P0[1-8]/$"));
    await expect(card.locator("iframe")).toHaveAttribute("src", href!);
  }
  await page.locator("[data-save=t18] [data-star]").click();
  await page.goto("/direction/");
  await expect(page.locator("[data-choice=t18]")).toBeVisible();
  await page.goto("/compare/?left=t17&right=t18&view=P03");
  await expect(page.locator("iframe").first()).toHaveAttribute(
    "src",
    "/themes/t17/P03/",
  );
  await expect(page.locator("iframe").last()).toHaveAttribute(
    "src",
    "/themes/t18/P03/",
  );
});

test("Posters, titles, spreads and the atlas lead into real sequences", async ({
  page,
}) => {
  await page.goto("/themes/t18/");
  await page.locator(".sheet").nth(2).click();
  await expect(page.locator("dialog img")).toHaveCount(3);
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog a")).toHaveAttribute(
    "href",
    "/themes/t18/P04/",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".sheet").nth(3)).toBeFocused();
  await page.goto("/themes/t11/");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".spread:visible img")).toHaveCount(2);
  await page.locator("[data-back]").click();
  await page.locator("footer a").click();
  await page.locator(".spread:visible").getByRole("button").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".viewer .paging span")).toHaveText("2 / 9");
  await page.keyboard.press("Escape");
  await expect(page.locator("[data-pages]")).toHaveText("02 — 03");
  await page.goto("/themes/t14/");
  await page.locator("[data-title]").nth(2).focus();
  await expect(page.locator("#P03")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/t14\/P03\//);
  await page.goto("/themes/t17/");
  await page.locator('[data-source="P03-6"]').click();
  await page.locator(".source:visible").click();
  await expect(page.locator(".selected img")).toHaveAttribute(
    "data-frame",
    "P03-6",
  );
  await page.locator(".return").click();
  await expect(page.locator(".source:visible")).toContainText("Sacred Loop!!");
  await page.locator("[data-motif]").last().click();
  await expect(page.locator(".board:visible [data-source]")).toHaveCount(7);
});

test("Touch opens an inline title preview before navigation", async ({
  browser,
}) => {
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    baseURL: "http://127.0.0.1:4321",
  });
  await page.goto("/themes/t14/");
  await page.locator("[data-title]").nth(1).tap();
  await expect(page.locator("#P02")).toBeVisible();
  await page.locator("#P02").tap();
  await expect(page).toHaveURL(/t14\/P02\//);
  await page.close();
});
