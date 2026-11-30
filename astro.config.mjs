import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://toneeraj.com",
  integrations: [react()],
  trailingSlash: "ignore",
  build: { format: "directory", assets: "assets" },
});
