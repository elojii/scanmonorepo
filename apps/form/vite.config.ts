import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({ insertTypesEntry: true }), // Generates type declarations
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"), // Ensure this is a TypeScript file
      name: "@elojii/scan",
      fileName: "@elojii/scan",
    },
    rollupOptions: {
      external: ["react", "react-dom"], // Keep peer dependencies external
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
