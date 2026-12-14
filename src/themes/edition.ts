import { series, url } from "../data/series";
export const number = (n: number) => String(n).padStart(2, "0");
export function edition(id: string, project: (typeof series)[number]) {
  const link = (view = "home") => url(id, view);
  const next = series[(series.indexOf(project) + 1) % series.length];
  return { link, next, date: project.date.replaceAll("-", ".") };
}
