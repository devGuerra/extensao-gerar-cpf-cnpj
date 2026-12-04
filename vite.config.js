import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // A extensao carrega os arquivos a partir da raiz do proprio pacote,
  // entao os caminhos dos assets precisam ser relativos.
  base: './',

  build: {
    // Mantem a pasta de saida que o projeto ja usava com o CRA.
    outDir: 'build',
    emptyOutDir: true,
    target: 'chrome111',

    // O polyfill de modulepreload do Vite injeta um <script> inline,
    // que a CSP padrao do Manifest V3 bloqueia.
    modulePreload: { polyfill: false },

    rollupOptions: {
      input: {
        index: 'index.html',
        background: 'src/background.js',
      },
      output: {
        // O manifest aponta para background.js, entao essa entrada nao
        // pode levar hash no nome. As demais seguem com hash.
        entryFileNames: (chunk) =>
          chunk.name === 'background'
            ? 'background.js'
            : 'assets/[name]-[hash].js',
      },
    },
  },
});
