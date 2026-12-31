import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import { EXPERIENCES, PROJECTS } from './src/data/portfolioItems'
import { CASE_STUDIES } from './src/data/caseStudies'
import { buildPortfolioMarkdown } from './scripts/generate-md.mjs'

function portfolioMarkdownPlugin() {
  const getMarkdown = () => buildPortfolioMarkdown(EXPERIENCES, PROJECTS, CASE_STUDIES)
  return {
    name: 'portfolio-markdown',
    configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, res: { setHeader: (k: string, v: string) => void; end: (s: string) => void }, next: () => void) => void) => void } }) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/portfolio.md' || req.url === '/llms.txt') {
          res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
          res.end(getMarkdown())
          return
        }
        next()
      })
    },
    generateBundle(this: { emitFile: (file: { type: 'asset'; fileName: string; source: string }) => void }) {
      const md = getMarkdown()
      this.emitFile({ type: 'asset', fileName: 'portfolio.md', source: md })
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: md })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), vanillaExtractPlugin(), portfolioMarkdownPlugin()],
})
