import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV || "production", process.cwd(), [
  "SITE_URL",
  "BASE_PATH",
]);
const segments = (env.BASE_PATH || "/").trim().split("/").filter(Boolean);

export default defineConfig({
  site: new URL(env.SITE_URL || "https://evernear.pages.dev").origin,
  base: "/" + segments.join("/"),
  output: "static",
  vite: { plugins: [tailwindcss()] },
});
