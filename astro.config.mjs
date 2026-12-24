import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
// @ts-check
import { defineConfig } from "astro/config";

import { codeTheme } from "./src/markdown/code-theme.mjs";
import { figures } from "./src/markdown/figures.mjs";

export default defineConfig({
  site: "https://rchrdkvcs.dev",
  integrations: [icon(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    processor: satteri({ hastPlugins: [figures] }),
    shikiConfig: { theme: codeTheme },
  },
});
