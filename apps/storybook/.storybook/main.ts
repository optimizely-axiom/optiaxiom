import type { StorybookConfig } from "@storybook/react-vite";

import { reactDocgenPlugin } from "./react-docgen-plugin.ts";

const config: StorybookConfig = {
  addons: [
    "@storybook/addon-vitest",
    "storybook-addon-test-codegen",
    "@storybook/addon-a11y",
    "@storybook/addon-designs",
    "@storybook/addon-themes",
  ],
  core: {
    disableTelemetry: true,
  },
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  staticDirs: ["../public"],
  stories: ["../src/**/*.stories.tsx"],
  typescript: {
    reactDocgen: false,
  },
  viteFinal: async (config) => {
    if (process.env.VITEST) {
      return config;
    }

    config.logLevel = "error";
    config.plugins?.push(reactDocgenPlugin());
    config.optimizeDeps?.include?.push(
      "chromatic/isChromatic",
      "react/jsx-dev-runtime",
      // Pulls in CommonJS use-sync-external-store, which needs pre-bundling.
      "@tanstack/react-table > @tanstack/react-store",
    );
    // proteus uses v8 and react uses v9; pre-bundling keeps one copy for both.
    config.optimizeDeps = {
      ...config.optimizeDeps,
      exclude: [
        ...(config.optimizeDeps?.exclude ?? []),
        "@tanstack/react-table",
      ],
    };
    return config;
  },
};

export default config;
