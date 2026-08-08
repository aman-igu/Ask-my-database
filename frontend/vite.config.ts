import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite is the tool that runs your dev server and bundles the app.
// This config just says "use the React plugin" and "send /api requests to my Node backend".
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Any fetch("/api/...") from the frontend gets forwarded to your Express server.
      // This avoids CORS headaches during development.
      "/api": "http://localhost:3001"
    }
  }
});
