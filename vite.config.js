import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// dev server runs on port 3000 (Vite's default is 5173)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // forwards any request starting with /api to the backend on port 8080.
    // the backend doesn't allow cross-port requests (no CORS), so without this
    // the browser would block fetch calls from :3000 to :8080
    proxy: {
      "/api": "http://localhost:8080",
    },
  },
});
