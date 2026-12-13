import type { Photo } from "./collection";
export interface Series {
  id: string;
  title: string;
  date: string;
  category: string;
  color: string;
  ink: string;
  note: string;
  photos: Photo[];
  cover: Photo;
}
const specs = [
  [
    "360D Festival",
    "2026-11-26",
    "Cultural event",
    "#f35b27",
    "#1c1410",
    8,
    "A grid of ink stamps gives way to a table full of hands.",
  ],
  [
    "愛惜翻閱。",
    "2026-12-05",
    "Editorial",
    "#c9a66c",
    "#211909",
    7,
    "在書攤之間，視線從封面移向翻頁的手。",
  ],
  [
    "Sacred Loop!!",
    "2026-11-22",
    "Live music",
    "#272729",
    "#f5f4ed",
    5,
    "A hand on the strings. A face at the microphone. The guitar returns at the end.",
  ],
  [
    "執手眷顧。",
    "2026-10-17",
    "Wedding",
    "#752d20",
    "#fff2df",
    4,
    "從交換戒指的手，望向身後整排的歌聲。",
  ],
  [
    "Singers’ on Team",
    "2026-08-11",
    "Portraits",
    "#462342",
    "#ffdfcb",
    6,
    "Hands rise into the light, again and again.",
  ],
  [
    "Todoo® Card E-Instant Film",
    "2026-08-27",
    "Still life",
    "#debdb1",
    "#261919",
    5,
    "The edges of a box, a phone and a print draw one rectangle inside another.",
  ],
  [
    "Heaven Rehearsal",
    "2026-06-28",
    "Documentary",
    "#824626",
    "#fff1db",
    1,
    "The frame widens from the violin section to a room full of voices.",
  ],
  [
    "大地掌紋。",
    "2026-02-14",
    "Landscape",
    "#535440",
    "#f9f3dd",
    3,
    "石縫、草根、泥土。地表的細紋慢慢連成一幅風景。",
  ],
] as const;
const descriptions = [
  [
    "Festival signage by a railing",
    "Blue prints on a wall of tiles",
    "Painted figures hanging in a row",
    "Colourful figures on a display table",
    "Small illustrations pinned to a board",
    "A sheet of black and red drawings",
    "Rows of paper goods in a wooden tray",
    "Hands choosing small white pieces",
    "Hands unfolding a festival guide",
  ],
  [
    "A long table of publications",
    "A wristband beside a book stall",
    "Yellow and black booklets on display",
    "Two readers across a table",
    "A sign asking visitors to handle books with care",
    "Visitors reading among the stalls",
    "A seated reader beside a blue chair",
    "An open paper fan",
    "A visitor browsing the display",
  ],
  [
    "A hand playing electric guitar",
    "A phone screen in the audience",
    "Close-up of lettering on fabric",
    "A hand moving above a controller",
    "A singer leaning into a microphone",
    "Fingers on the bass strings",
    "A microphone between musicians",
    "A cable running down a shirt",
    "A guitar standing beside equipment",
  ],
  [
    "The couple facing one another",
    "Side view of the couple with a bouquet",
    "The couple reading from paper",
    "The exchange of rings",
    "The couple facing the choir",
    "Two views of a signing table in one composition",
    "A bouquet beside clasped hands",
    "Flowers on a dark car",
    "Stacks of red gift boxes",
  ],
  [
    "An arm raised against a patterned screen",
    "Singer under a white spotlight",
    "Singer lit in purple with an open palm",
    "A vocalist in front of projected words",
    "A beam of light behind a singer",
    "A singer reaching toward a red screen",
    "A musician with raised hands and a guitar",
    "A vocalist with a hand over his heart",
    "Singer framed by stage lighting",
  ],
  [
    "A hand sliding open a box",
    "A phone in front of a black box",
    "A closer view of the phone and packaging",
    "Packaging beside a pale phone",
    "The upright box in a narrow pool of light",
    "A hand lifting the phone",
    "A phone standing behind the open box",
    "A white insert on a black tray",
    "A close view of the box lid",
  ],
  [
    "A violin section in rehearsal",
    "A crowd facing the stage",
    "A choir reading sheet music",
    "A close view of a guitar",
    "A phone held up in front of the choir",
    "Two musicians at keyboards",
    "The ensemble beneath a screen",
    "Hands holding a programme",
    "Stacks of printed programmes",
  ],
  [
    "Brown and yellow ground cover",
    "Patches of pale earth",
    "Fine roots crossing green rock",
    "A pale rock in dry grass",
    "A pole above a sloping bank",
    "Dense tangled stems",
    "Green shoots among stones",
    "Grey rock and dry leaves",
    "A pale stone partly hidden in grass",
  ],
];
export const series: Series[] = specs.map(
  ([title, date, category, color, ink, hero, note], i) => {
    const id = "P0" + (i + 1);
    const photos = Array.from({ length: 9 }, (_, j) => ({
      id: id + "-" + (j + 1),
      width: i === 7 ? 1620 : 1440,
      height: i === 7 ? 1080 : 1920,
      alt: descriptions[i][j],
    }));
    return {
      id,
      title,
      date,
      category,
      color,
      ink,
      note,
      photos,
      cover: photos[hero - 1],
    };
  },
);
export const url = (theme: string, view = "home") =>
  "/themes/" +
  theme +
  "/" +
  (view === "home" ? "" : (view === "index" ? "projects" : view) + "/");
export type ThemeProps = { view: string; project: Series };
