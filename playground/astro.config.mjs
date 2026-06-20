import { defineConfig } from "astro/config";
import blockCms from "astro-block-cms";

export default defineConfig({
  integrations: [
    blockCms({
      apiBaseUrl: "https://api.tokobunga-24jam.com",
      debug: true,
    }),
  ],
});
