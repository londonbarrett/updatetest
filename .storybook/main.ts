import type { StorybookConfig } from "@storybook/nextjs-vite"

const config: StorybookConfig = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
  ],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  staticDirs: ["../public"],
  viteFinal: async (config) => {
    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        "@": "./app",
        "@common": "./common",
        "@components": "./common/components",
        "@hooks": "./common/hooks",
        "@public": "./public",
        "@store": "./common/store",
        "@types": "./types.d.ts",
        "@ui": "./common/ui",
        "@util": "./common/util",
      }
    }

    // Set environment variables for Storybook
    config.define = {
      ...config.define,
      "process.env.DATABASE_URL": JSON.stringify(
        "postgresql://mock:mock@mock:5432/mock",
      ),
      "process.env.NEXTAUTH_URL": JSON.stringify(
        "http://localhost:6006",
      ),
      "process.env.NEXTAUTH_SECRET": JSON.stringify("storybook-secret"),
    }

    return config
  },
}
export default config
