/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({
  test: {
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    testTimeout: 10_000, // default timeout for each test: 10 seconds
    // Vitest configuration options
  },
});
