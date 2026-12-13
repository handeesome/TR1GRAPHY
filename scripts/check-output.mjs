import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// M01 is placeholder-only outside local development.
for (const entry of readdirSync("dist", {
  recursive: true,
  withFileTypes: true,
})) {
  const file = join(entry.parentPath, entry.name);
  if (!entry.isFile()) continue;
  if (/\.(jpe?g|webp|avif|png|heic|zip|json)$/i.test(file))
    throw Error("Unexpected media or data in build: " + file);
  if (
    /\.(html|js|css|svg)$/.test(file) &&
    /\/prints\/|[\\/]references[\\/]|selection\.json|data:image\/(jpeg|webp|png)|\d{17,}_\d+\.jpg/i.test(
      readFileSync(file, "utf8"),
    )
  )
    throw Error("Check for private source references in " + file);
}
console.log("Static output passed the M01 media and path checks.");
