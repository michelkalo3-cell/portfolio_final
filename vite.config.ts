import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    css: true,
    // Les tests d'intégration rendent la page entière sous jsdom ; le délai
    // par défaut (5 s) est trop court quand plusieurs workers tournent.
    testTimeout: 15000,
  },
});
