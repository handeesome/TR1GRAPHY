import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { createHash } from "node:crypto";
import sharp from "sharp";
const approved = JSON.parse(
  readFileSync("src/data/public-photos.json", "utf8"),
);
const pending = new Set(Object.keys(approved));
for (const entry of readdirSync("dist", {
  recursive: true,
  withFileTypes: true,
})) {
  const file = join(entry.parentPath, entry.name);
  if (!entry.isFile()) continue;
  const match = file
    .replaceAll("\\", "/")
    .match(/^dist\/approved\/(P0[1-8]-[1-9])\.webp$/);
  if (match) {
    const id = match[1];
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    const meta = await sharp(file).metadata();
    if (
      approved[id] !== hash ||
      meta.exif ||
      meta.iptc ||
      meta.xmp ||
      meta.format !== "webp"
    )
      throw Error("Unapproved derivative or metadata: " + id);
    pending.delete(id);
    continue;
  }
  if (!/\.(html|css|js|mjs|svg|woff2?|txt)$/i.test(file))
    throw Error("Unexpected media or data in build: " + file);
  if (
    /\.(html|js|css|svg)$/.test(file) &&
    /\/prints\/|[\\/]references[\\/]|selection\.json|sources\.json|data:image\/(jpeg|webp|png)|\d{17,}_\d+\.jpg/i.test(
      readFileSync(file, "utf8"),
    )
  )
    throw Error("Check for private source references in " + file);
}
if (pending.size) throw Error("Approved file missing: " + [...pending]);
console.log(
  "Static media and path checks passed. Approved photos: " +
    Object.keys(approved).length,
);
