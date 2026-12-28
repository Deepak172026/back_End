import { defineConfig, searchForWorkspaceRoot } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    {
      name: 'original-day-three-card-import',
      enforce: 'pre',
      resolveId(source, importer) {
        if (source === './components/cards' && importer?.replaceAll('\\', '/').includes('/react/Day3/')) {
          return this.resolve('./components/Cards.jsx', importer, { skipSelf: true })
        }
      },
    },
    react(),
    tailwindcss(),
  ],
  resolve: { dedupe: ['react', 'react-dom', 'react-router', 'react-router-dom'] },
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), fileURLToPath(new URL('..', import.meta.url))] } },
})
