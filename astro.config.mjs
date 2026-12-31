// @ts-check
import { fileURLToPath } from "node:url";

import partytown from "@astrojs/partytown";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import solidJs from "@astrojs/solid-js";
import vue from "@astrojs/vue";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://games.ananthu.dev",

  integrations: [
    react({ include: ["**/react/*"] }),
    solidJs({ include: ["**/solid/*"] }),
    vue({ include: ["**/vue/*"] }),
    sitemap({
      // Exclude pages marked `noindex` (unfinished games) from the sitemap.
      filter: (page) => !page.includes("/nera"),
    }),
    partytown(),
  ],

  vite: {
    plugins: [tailwindcss()],
    // Astro only reads tsconfig `paths` when `baseUrl` is set, which TypeScript 7 rejects.
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
  },
});
