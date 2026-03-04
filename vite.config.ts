import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    dts({ rollupTypes: true }),
  ],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'GhostGuide',
      formats: ['es', 'umd', 'iife'],
      fileName: (format) => {
        const map: Record<string, string> = { es: 'ghostguide.esm.js', umd: 'ghostguide.umd.js', iife: 'ghostguide.iife.js' };
        return map[format] ?? `ghostguide.${format}.js`;
      },
    },
    sourcemap: true,
    minify: 'esbuild',
    target: 'es2020',
  },
});
