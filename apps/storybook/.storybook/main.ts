import type { StorybookConfig } from "@storybook/react-vite";

import { fileURLToPath } from "node:url";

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
  experimental_docgenProvider: async (providers = []) => [
    ...providers,
    {
      moduleSpecifier: fileURLToPath(
        import.meta.resolve("./docgen-provider.ts"),
      ),
    },
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  staticDirs: ["../public"],
  stories: ["../src/**/*.stories.tsx"],
  storySorts: [{ method: "alphabetical" }],
  typescript: {
    // `typescript` aliases 6.0, whose compiler API the docgen server runs
    // through a slower backend.
    docgenSpecifier: "@typescript/native",
    // Without it, Storybook falls back to react-docgen, which is not
    // installed, when TypeScript is unusable for the docgen server.
    reactDocgen: false,
  },
  viteFinal: async (config) => {
    if (process.env.VITEST) {
      return config;
    }

    config.logLevel = "error";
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
