import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://pages.yzljc.top',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
})
