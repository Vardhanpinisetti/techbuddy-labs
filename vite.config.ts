import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwind()],
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem,key}",
        "**/.git/**",
        "**/server/**",
        "**/*.local/**",
        "**/*.sqlite*",
        "**/*.db*",
      ],
    },
    proxy:
      mode === "connected"
        ? { "/api": { target: "http://127.0.0.1:4174", xfwd: false } }
        : undefined,
  },
}));
