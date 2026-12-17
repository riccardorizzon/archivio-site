// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()],

  // La barra di sviluppo di Astro copriva l'angolo del sito durante le revisioni.
  devToolbar: { enabled: false }
});