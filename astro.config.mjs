// @ts-check

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { defineConfig, fontProviders } from 'astro/config';

import checker from 'vite-plugin-checker';

// https://astro.build/config
export default defineConfig({
  site: 'https://ax-sh.github.io',

  // omit if the repo is YOUR_USERNAME.github.io or you use a custom domain
  base: '/blog',

  // base: '/YOUR_REPO', // omit if the repo is YOUR_USERNAME.github.io or you use a custom domain
  integrations: [
mdx(),
sitemap(),
react(),
],

  // vite(config){
  //   return {}
  // }
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
    },
    {
      provider: fontProviders.google(),
      name: 'Lato',
      cssVariable: '--font-lato',
    },
    {
      provider: fontProviders.local(),
      name: 'Atkinson',
      cssVariable: '--font-atkinson',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/atkinson-regular.woff'],
            weight: 400,
            style: 'normal',
            display: 'swap',
          },
          {
            src: ['./src/assets/fonts/atkinson-bold.woff'],
            weight: 700,
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],

  vite: {
    plugins: [
      checker({
        typescript: true,
        eslint: {
          lintCommand: 'eslint "./src/**/*.{ts,tsx}"',
        },
      }),
      tailwindcss(),
    ],
  },
});
