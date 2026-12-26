import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  // Browsers with light-dark(). An older target rewrites the colors, and some come out wrong.
  build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] },
});
