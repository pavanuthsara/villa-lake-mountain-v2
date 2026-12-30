import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import photos from "./scripts/vite-plugin-photos.js";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), photos()],
});
