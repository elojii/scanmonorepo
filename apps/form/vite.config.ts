// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import alias from "@rollup/plugin-alias";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),

    // 1) Tell the dts plugin to roll up *all* declarations (yours + shared)
    dts({
      insertTypesEntry: true, // your existing entry point
      rollupTypes: true, // <–– bundle imported .d.ts files into one
      include: [
        // <–– follow imports into shared/src too
        "src/**/*.ts",
        "../../packages/shared/src/**/*.ts",
      ],
    }),

    // 2) Make sure both Vite and TS see @repo/shared as your local source
    alias({
      entries: [
        {
          find: "@repo/shared",
          replacement: resolve(__dirname, "../../packages/shared/src"),
        },
      ],
    }),
  ],

  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "@elojii/scan",
      fileName: "@elojii/scan",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      // Only externalize true peers (react, etc).
      // Do NOT externalize @repo/shared so its code is bundled.
      external: (id) => ["react", "react-dom"].includes(id),
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
