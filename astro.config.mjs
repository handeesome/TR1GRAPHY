import { defineConfig } from "astro/config";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

// Only the loopback dev server can resolve the private selection.
const selection = ".local/selection.json";
const localPhotos = {
  name: "lab-local-prints",
  apply: "serve",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = (req.url || "").split("?")[0];
      if (
        /^\/(references|screenshots|\.local|\.review[^/]*)(\/|$)/i.test(path)
      ) {
        res.writeHead(404);
        return res.end();
      }
      // Serve only the explicitly selected reference stills during local review.
      const still = /^\/reference-preview\/(R(?:0[1-9]|[1-3]\d))\.jpg$/.exec(path);
      if (still) {
        const file = resolve("screenshots/reference-previews", still[1] + ".jpg");
        if (!existsSync(file)) {
          res.writeHead(404);
          return res.end();
        }
        res.writeHead(200, {
          "Content-Type": "image/jpeg",
          "Cache-Control": "private, no-store",
        });
        return res.end(readFileSync(file));
      }
      next();
    });
    const read = (path) =>
      existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
    const files = read(selection);
    for (const [id, record] of Object.entries(read(".local/sources.json"))) {
      record.ordered.forEach(({ name }, i) => {
        files[id + "-" + (i + 1)] = name;
      });
    }
    const cache = new Map();
    server.middlewares.use(async (req, res, next) => {
      const match =
        /^\/prints\/(\d{2}|P0[1-8]-[1-9])-(240|480|960|1440)\.webp$/.exec(
          req.url || "",
        );
      if (!match) return next();
      const [, id, size] = match;
      const name = files[id];
      const fallback = () => {
        res.writeHead(302, { Location: "/plate.svg" });
        res.end();
      };
      if (typeof name !== "string" || !/^[^/\\:]+\.jpe?g$/i.test(name))
        return fallback();
      try {
        if (!cache.has(req.url)) {
          const data = await sharp(resolve("references/photography", name))
            .rotate()
            .resize({ width: Number(size), withoutEnlargement: true })
            .webp({ quality: 91 })
            .toBuffer();
          cache.set(req.url, data);
        }
        res.writeHead(200, {
          "Content-Type": "image/webp",
          "Cache-Control": "private, no-store",
        });
        res.end(cache.get(req.url));
      } catch {
        fallback();
      }
    });
  },
};
export default defineConfig({
  devToolbar: { enabled: false },
  server: { host: "127.0.0.1" },
  vite: {
    plugins: [localPhotos],
    server: {
      watch: {
        ignored: ["**/references/**", "**/screenshots/**", "**/.local/**"],
      },
      fs: {
        deny: [
          ".env",
          ".env.*",
          "*.{crt,pem}",
          "**/.git/**",
          "**/references/**",
          "**/.local/**",
          "**/.review*",
          "**/screenshots/**",
        ],
      },
    },
  },
});
