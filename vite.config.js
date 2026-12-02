import process from "node:process";
import { defineConfig, loadEnv } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tailwindcss()],

    server: {
      proxy: {
        "/api/countries": {
          target: "https://api.restcountries.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/countries/, "/countries/v5"),
          headers: {
            Authorization: `Bearer ${env.REST_COUNTRIES_API_KEY}`,
          },
        },
      },
    },

    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.js"],
      clearMocks: true,
    },
  };
});