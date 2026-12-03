import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project sites live under /<repository-name>/; user and
// organization sites (<owner>.github.io) are served from the domain root.
const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/')
const base = repository && repository.toLowerCase() !== `${owner?.toLowerCase()}.github.io`
  ? `/${repository}/`
  : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
