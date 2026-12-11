import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pages serves from docs/ at /smile-line/, so base has to match the repo name.
export default defineConfig({
  base: "/smile-line/",
  plugins: [react()],
  build: { outDir: "docs", emptyOutDir: true },
});
