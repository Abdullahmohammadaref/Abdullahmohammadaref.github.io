import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import { buildPortfolioMarkdown } from './scripts/generate-md.mjs'

function portfolioMarkdownPlugin() {
  return {
    name: 'portfolio-markdown',
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: { setHeader: (k: string, v: string) => void; end: (s: string) => void }, next: () => void) => void) => void } }) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/portfolio.md' || req.url === '/llms.txt') {
          res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
          res.end(buildPortfolioMarkdown())
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), vanillaExtractPlugin(), portfolioMarkdownPlugin()],
})
