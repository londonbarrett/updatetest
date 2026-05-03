import type { Preview } from "@storybook/nextjs-vite"
import React from "react"
import StoreProvider from "../common/store/provider"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "../common/ui/tooltip"
import "../app/tailwind.css"
import SessionProvider from "../auth/provider"

const preview: Preview = {
  decorators: [
    (Story, { args }) => {
      return (
        <SessionProvider>
          <StoreProvider initialState={args.initialState}>
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
            >
              <TooltipProvider>
                <Story />
              </TooltipProvider>
            </ThemeProvider>
          </StoreProvider>
        </SessionProvider>
      )
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
}

export default preview
