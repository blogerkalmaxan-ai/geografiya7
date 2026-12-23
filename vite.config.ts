import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Har bir qurishda yangi versiya raqami: sana + commit (Vercel beradi)
const d = new Date(Date.now() + 5 * 3600 * 1000)
const stamp = d.toISOString().slice(0, 16).replace('T', ' ')
const sha = (process.env.VERCEL_GIT_COMMIT_SHA || 'local').slice(0, 7)
const VERSION = `${d.toISOString().slice(0, 10).replace(/-/g, '.')}-${sha}`

const versionFile = (): Plugin => ({
  name: 'version-file',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version: VERSION, built: stamp }) })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), versionFile()],
  define: { __APP_VERSION__: JSON.stringify(VERSION), __APP_BUILT__: JSON.stringify(stamp) },
})
