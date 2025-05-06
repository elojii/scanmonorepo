import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import alias from '@rollup/plugin-alias';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    react(),
    dts({ insertTypesEntry: true }),
    alias({
      entries: [
        { find: '@repo/shared', replacement: resolve(__dirname, '../../packages/shared/src') },
      ],
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: '@elojii/validator',
      fileName: '@elojii/validator',
    },
  },
});
