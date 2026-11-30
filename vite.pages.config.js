import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist-pages",
    rollupOptions: { output: { manualChunks: { three: ["three"] } } },
  },
});
