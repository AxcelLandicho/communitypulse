import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// host: true exposes the dev/preview server on your machine's network IP so
// you can open it from a phone or another laptop on the same Wi-Fi
// (e.g. http://192.168.x.x:5173). Vite prints the Network URL on start.
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173, strictPort: false },
  preview: { host: true, port: 4173 },
})
