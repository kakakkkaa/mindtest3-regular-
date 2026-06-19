import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
    plugins: [react()],
    // Static hosting (Cloudflare Pages/Workers) serves from root.
    base: "./",
    server: {
        port: 5173,
    },
});
