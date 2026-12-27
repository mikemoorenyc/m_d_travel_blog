// @ts-check
import { defineConfig ,fontProviders} from 'astro/config';
import vercel from '@astrojs/vercel';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';
// https://astro.build/config
export default defineConfig({
  fonts: [
      {
        provider: fontProviders.google(),
        name: "Inter",
        cssVariable: "--font-inter",
        weights: ["100 900"],
        styles: ["normal", "italic"],
        display: "swap",
        fallbacks: ["sans-serif"],
        // Optional: the opsz axis (14..32) from your URL
        options: {
          experimental: {
            variableAxis: {
              opsz: [["14", "32"]],
            },
          },
        },
      },
      {
        provider: fontProviders.google(),
        name: "Sofia Sans",
        cssVariable: "--font-sofia-sans",
        weights: ["1 1000"],
        styles: ["normal", "italic"],
        display: "swap",
        fallbacks: ["sans-serif"],
      },
      {
        provider: fontProviders.google(),
        name: "Source Code Pro",
        cssVariable: "--font-source-code-pro",
        weights: ["200 900"],
        styles: ["normal", "italic"],
        display: "swap",
        fallbacks: ["monospace"],
      },
    ],
  adapter: vercel(),
  integrations: [svelte()],

  vite: {
    plugins: [tailwindcss()],
  },
  image: {
      domains: ['storage.googleapis.com', 'res.cloudinary.com'],
    },
});
