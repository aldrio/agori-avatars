import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 15000,
    rollupOptions: {
      // Render serves 404.html for addresses that don't exist
      input: ["index.html", "404.html"],
    },
  },
});
