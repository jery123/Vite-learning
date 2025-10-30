import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { WaterMarkPlugin } from './plugins/WaterMarkPlugin';
import Inspect from 'vite-plugin-inspect';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    Inspect(),
    WaterMarkPlugin(
      {
        color: "red",
        text: "Vite Watermark",
      }
    )],
})
