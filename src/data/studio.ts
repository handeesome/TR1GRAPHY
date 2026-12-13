import { url } from "./series";
import { references } from "./references";
import { experiments } from "./experiments";
export const themes = [
  [
    "Independent Zine",
    "Issues / Graphic type / Spreads",
    "把每组作品装订成一期。观察封面上的字和照片，哪一个先抓住你。",
  ],
  [
    "Exhibition Identity",
    "Posters / Colour / Rooms",
    "在八个展厅之间切换，看看色彩与排版能否让你记住不同的系列。",
  ],
  [
    "Visual Catalogue",
    "Folio numbers / Index / Plates",
    "在索引和图版之间切换，试试从一个编号找回一张照片。",
  ],
  [
    "Contemporary Gallery",
    "White space / Single prints",
    "暂时移开文字，比较原始画幅与留白怎样影响观看距离。",
  ],
  [
    "Visual Journal",
    "Dates / Field notes / Essays",
    "从最近一篇开始，顺着时间读下去，感受不同题材之间的停顿。",
  ],
  [
    "Interactive Exhibition",
    "Image stacks / Motion / Sequence",
    "从层叠的照片里选取一组，留意动作有没有帮助你理解前后关系。",
  ],
].map(([name, traits, note], i) => ({
  id: "t0" + (i + 1),
  name,
  traits,
  note,
  status: "Working study",
  href: url("t0" + (i + 1)),
}));
export const pcs = [
  "Exhibition Index",
  "Publication Covers",
  "Full-Screen Transition",
  "Three-Print Poster",
].map((name, i) => ({
  id: "PCS-0" + (i + 1),
  name,
  href: "/interactions/project-colors/" + (i + 1) + "/",
  note: [
    "以色票切换展厅，比较标题和图片的位置。",
    "把系列当作封面，比较图形与书名的关系。",
    "重播进场动作，观察背景和图像的连续性。",
    "用一张主图和两张细节构成展览海报。切到 PCS-03 对照同一系列。",
  ][i],
}));
export const legacy = experiments.flatMap((e) =>
  e.live.map((v) => ({
    id: "legacy-" + v.id,
    name: v.id + " · " + v.title,
    href: "/lab/" + v.id.toLowerCase() + "/",
    note: v.note,
    category:
      v.id === "O01"
        ? "Opening experience"
        : v.id === "T01"
          ? "Typography"
          : "Homepage and composition",
    source: "TR1GRAPHY · Vol. 01",
  })),
);
export const interactions = [
  ...pcs,
  legacy.find((e) => e.id === "legacy-O01")!,
];
const parts = [
  [
    "Homepage and composition",
    "Issue cover",
    "t01",
    "home",
    "R02",
    "从单期封面进入一组作品。",
  ],
  [
    "Typography",
    "Title as poster",
    "t02",
    "home",
    "R07",
    "标题的字宽和颜色成为展览的一部分。",
  ],
  [
    "Navigation",
    "Issue shelf",
    "t01",
    "index",
    "R06",
    "浏览往期时仍能辨认每一期的封面。",
  ],
  [
    "Project index",
    "Numbered register",
    "t03",
    "index",
    "R03",
    "用固定列对齐标题、日期、数量与编号。",
  ],
  [
    "Project identity",
    "Room palette",
    "t02",
    "home",
    "R07",
    "用不同的前景色和底色区分八个展厅。",
  ],
  [
    "Editorial layout",
    "Essay spreads",
    "t01",
    "P01",
    "R01",
    "比较主图与辅助图的比例。",
  ],
  [
    "Photo gallery",
    "Full prints",
    "t04",
    "P08",
    "R12",
    "看横幅作品怎样在白墙上保持原比例。",
  ],
  [
    "Photo viewer",
    "Keyboard lightbox",
    "t04",
    "P03",
    "R18",
    "点开照片，使用方向键翻页，Esc 返回原位。",
  ],
  [
    "Opening experience",
    "Stack of prints",
    "t06",
    "home",
    "R16",
    "用层叠关系提示还有更多作品。",
  ],
  [
    "Page transitions",
    "Exhibition change",
    "t02",
    "home",
    "R07",
    "切换展览时比较文字与照片进入的先后。",
  ],
  [
    "Archive and catalogue",
    "Contact sheets",
    "t03",
    "P02",
    "R13",
    "从编号定位到具体的图版。",
  ],
  [
    "Graphic details",
    "Issue numbering",
    "t01",
    "home",
    "R02",
    "把期号当作与标题并列的视觉记号。",
  ],
  [
    "Editorial layout",
    "Dated entries",
    "t05",
    "home",
    "R04",
    "日期和短句串联一组照片。",
  ],
  [
    "Navigation",
    "Chronology",
    "t05",
    "index",
    "R05",
    "按时间而非系列编号来找作品。",
  ],
  [
    "Photo gallery",
    "Immersive sequence",
    "t06",
    "P05",
    "R17",
    "切换照片，观察连续阅读时的观看距离。",
  ],
];
export const elements = [
  ...parts.map(([category, name, theme, view, ref, note], i) => ({
    id: "E" + (i + 1),
    name,
    category,
    href: url(theme, view),
    note,
    source:
      theme.toUpperCase() + " · " + references.find((r) => r.id === ref)!.name,
  })),
  ...legacy,
];
export const collection = [
  ...themes.map((t) => ({ ...t, group: "Themes" })),
  ...references.map((r) => ({ ...r, group: "References" })),
  ...elements
    .filter((e) => e.id !== "legacy-O01")
    .map((e) => ({ ...e, group: "Elements" })),
  ...interactions.map((p) => ({ ...p, group: "Interactions" })),
];
