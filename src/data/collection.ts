export interface Photo {
  id: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  date?: string;
  colorMode?: "color" | "monochrome";
}
export interface Project {
  slug: string;
  title: string;
  titleEn?: string;
  titleZh?: string;
  date?: string;
  themeColor?: string;
  category?: string;
  cover: Photo;
  photos: Photo[];
}
const plate = (id: string, alt: string, width = 1440): Photo => ({
  id,
  alt,
  width,
  height: (width * 4) / 3,
});

export const plates = [
  plate("01", "A dark horse cantering across pale ground in black and white"),
  plate("02", "An orange butterfly among blossom and bare branches", 1080),
  plate("03", "Three hanging lamps beside a tall stained glass window"),
  plate("04", "Hooves scattering pale grit in black and white"),
  plate("05", "A musician in red playing a bass guitar"),
];
export const study: Project = {
  slug: "details",
  title: "An Archive of Details",
  cover: plates[0],
  photos: plates,
};
