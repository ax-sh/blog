/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

export default getViteConfig({
  test: {
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    // Vitest configuration options
  },
});
