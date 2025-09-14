// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true, hmr: { overlay: true } },

  // 👇 Allow JSX syntax in .js files under /src
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/,  // only your app code
    exclude: [],              // no excludes
  },

  // 👇 Be extra safe for dependency pre-bundling
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
});
