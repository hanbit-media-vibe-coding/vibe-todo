import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["/icons/icon-192.svg", "/icons/icon-512.svg"],
      manifest: {
        name: "Vibe Todo",
        short_name: "Vibe Todo",
        description: "집중하고 싶은 할 일들을 차분하게 정리하는 미니멀 투두 앱",
        theme_color: "#020617",
        background_color: "#020617",
        display: "standalone",
        start_url: "/",
        lang: "ko",
        icons: [
          {
            src: "/icons/icon-192.svg",
            sizes: "192x192",
            type: "image/svg+xml",
          },
          {
            src: "/icons/icon-512.svg",
            sizes: "512x512",
            type: "image/svg+xml",
          },
        ],
      },
    }),
  ],
  server: {
    port: 5173,
  },
});


