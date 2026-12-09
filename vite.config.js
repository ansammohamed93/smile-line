import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The repo is published from docs/ on GitHub Pages at /smile-line/, so the base
// has to match the repo name for deep links such as /smile-line/services to work.
export default defineConfig({
  base: "/smile-line/",
  plugins: [react()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
  },
});
