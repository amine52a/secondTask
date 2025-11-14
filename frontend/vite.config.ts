import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  root: 'frontend',   // points Vite to the frontend folder
  plugins: [react()],
  base: '/secondTask/',  // for GitHub Pages
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./frontend/src"),
      "@contexts": path.resolve(__dirname, "./frontend/src/contexts"),
      "@components": path.resolve(__dirname, "./frontend/src/components"),
      "@pages": path.resolve(__dirname, "./frontend/src/pages"),
      "@hooks": path.resolve(__dirname, "./frontend/src/hooks"),
      "@services": path.resolve(__dirname, "./frontend/src/services"),
      "@types": path.resolve(__dirname, "./frontend/src/types"),
    },
  },
});
