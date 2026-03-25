import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  output: 'static', // Default. For SSR: change to 'server' + install @astrojs/vercel adapter
  site: 'https://yourdomain.com',

  vite: {
    plugins: [tailwindcss()],
  },
})
