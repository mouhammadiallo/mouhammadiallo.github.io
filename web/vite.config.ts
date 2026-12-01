import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Le build est publié à la racine du dépôt (GitHub Pages, déploiement depuis la branche main).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: { outDir: "..", emptyOutDir: false, assetsDir: "static" },
})
