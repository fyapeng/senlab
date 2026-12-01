import { existsSync, readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import { localApi } from "./local-api.mjs";

const redirectsFile = new URL("./src/data/redirects.json", import.meta.url);
const redirects = existsSync(redirectsFile) ? JSON.parse(readFileSync(redirectsFile, "utf-8")) : {};

export default defineConfig({
  site: "https://senlab.sencium.org",
  trailingSlash: "always",
  redirects,
  vite: { plugins: [localApi()] },
});
