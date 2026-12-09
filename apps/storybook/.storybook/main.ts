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
  features: {
    // Props come from react-docgen-plugin.ts. With the docgen server on,
    // Controls loses its inferred controls and args-only argTypes.
    docgenServer: false,
  },
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  staticDirs: ["../public"],
  stories: ["../src/**/*.stories.tsx"],
  storySorts: [{ method: "alphabetical" }],
  typescript: {
    reactDocgen: false,
  },
  viteFinal: async (config) => {
    if (process.env.VITEST) {
      return config;
    }

    config.logLevel = "error";
    config.plugins?.push(reactDocgenPlugin());
    // Storybook adds its own optimizeDeps from a Vite plugin after viteFinal,
    // so `include` may not exist yet here.
    config.optimizeDeps = {
      ...config.optimizeDeps,
      // proteus uses v8 and react uses v9; pre-bundling keeps one copy for both.
      exclude: [
        ...(config.optimizeDeps?.exclude ?? []),
        "@tanstack/react-table",
      ],
      include: [
        ...(config.optimizeDeps?.include ?? []),
        "chromatic/isChromatic",
        "react/jsx-dev-runtime",
        // Pulls in CommonJS use-sync-external-store, which needs pre-bundling.
        "@tanstack/react-table > @tanstack/react-store",
      ],
    };
    return config;
  },
};

export default config;
