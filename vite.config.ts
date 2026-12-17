import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: /^@\/components\/ui\/(.*)$/,
        replacement: path.resolve(root, "registry/kumi/ui/$1"),
      },
      {
        find: /^@\/lib\/utils$/,
        replacement: path.resolve(root, "registry/kumi/lib/utils.ts"),
      },
      { find: /^@\/(.*)$/, replacement: path.resolve(root, "src/$1") },
    ],
  },
});
