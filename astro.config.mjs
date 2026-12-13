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
      next();
    });
    if (!existsSync(selection)) return;
    const files = JSON.parse(readFileSync(selection, "utf8"));
    const cache = new Map();
    server.middlewares.use(async (req, res, next) => {
      const match = /^\/prints\/(\d{2})-(480|960|1440)\.webp$/.exec(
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
