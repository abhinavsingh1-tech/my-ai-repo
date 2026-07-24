import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    globals: true,
    hookTimeout: 30000,
    setupFiles: ["tests/setup.ts"],
  },
});