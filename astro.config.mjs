import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { loadEnv } from "vite";

export default defineConfig({
  site:
    loadEnv(process.env.NODE_ENV || "production", process.cwd(), "SITE_URL")
      .SITE_URL || "https://evernear.pages.dev",
  output: "static",
  vite: { plugins: [tailwindcss()] },
});
