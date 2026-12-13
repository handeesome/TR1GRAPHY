type Variant = {
  id: string;
  title: string;
  note: string;
  view?: "book" | "spread" | "signature" | "invitation" | "type";
};
type Experiment = {
  id: string;
  title: string;
  category: string;
  description: string;
  variants: Variant[];
  dependencies?: string[];
  references?: { url: string; license: string }[];
};
export const registry = [
  {
    id: "01",
    title: "Homepage Explorations",
    category: "Composition",
    description: "Four introductions to the same collection.",
    variants: [
      {
        id: "H01",
        title: "The Photobook",
        view: "book",
        note: "A quiet cover. Compare the weight of the title with the dark silhouette across the gutter.",
      },
      {
        id: "H02",
        title: "The Editorial Spread",
        view: "spread",
        note: "A small detail leads to a larger frame. Compare how the three scales direct your eye.",
      },
      {
        id: "H03",
        title: "The Photographer’s Signature",
        view: "signature",
        note: "A bold wordmark anchors a black viewing room. Step through the plates to test the identity against each subject.",
      },
      {
        id: "H04",
        title: "The Exhibition Invitation",
        view: "invitation",
        note: "A small central print and a wide margin create a pause before entry.",
      },
    ],
  },
  {
    id: "02",
    title: "Opening Experiences",
    category: "Motion",
    description: "Motion between a cover and the first spread.",
    variants: [
      {
        id: "O01",
        title: "Photobook Opening",
        view: "book",
        note: "Follow the cover as its photograph settles into H01. Reduced motion goes directly to the spread.",
      },
      {
        id: "O02",
        title: "Contact Sheet to Hero",
        note: "Trace a single frame from a grid.",
      },
      {
        id: "O03",
        title: "Exhibition Reveal",
        note: "Explore a masked reveal.",
      },
    ],
  },
  {
    id: "03",
    title: "Gallery Layouts",
    category: "Sequence",
    description: "Compare rhythms across one series.",
    variants: [
      "Editorial Sequence",
      "White Cube Gallery",
      "Contact Sheet",
      "Horizontal Exhibition",
    ].map((title, i) => ({ id: "G0" + (i + 1), title, note: "Planned study" })),
  },
  {
    id: "04",
    title: "Project Color Systems",
    category: "Identity",
    description: "A palette for each series.",
    variants: [],
  },
  {
    id: "05",
    title: "Visual Archive",
    category: "Index",
    description: "Studies in chronological and thematic indexing.",
    variants: [],
  },
  {
    id: "06",
    title: "Photo Viewer",
    category: "Interaction",
    description: "An immersive, accessible viewing space.",
    variants: [],
  },
  {
    id: "07",
    title: "Typography & Visual Identity",
    category: "Identity",
    description: "Bilingual type, paper and space.",
    variants: [
      {
        id: "T01",
        title: "Type Specimen",
        view: "type",
        note: "Adjust the paper, type pairing and margin. Compare the Chinese and Latin titles with the caption and plate number.",
      },
    ],
  },
  {
    id: "08",
    title: "Navigation & Page Transitions",
    category: "Interaction",
    description: "Continuity between projects and pages.",
    variants: [],
  },
] satisfies Experiment[];

export const experiments = (registry as Experiment[]).map((item) => {
  const live = item.variants.filter((v) => v.view);
  return { ...item, live, status: live.length ? "In review" : "Planned" };
});
export type Entry = (typeof experiments)[number];
export const href = (v: Variant) => "/lab/" + v.id.toLowerCase() + "/";
