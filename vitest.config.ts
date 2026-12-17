import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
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
      {
        find: /^@\/(.*)$/,
        replacement: path.resolve(root, "src/$1"),
      },
    ],
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
