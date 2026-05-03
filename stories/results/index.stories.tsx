import { Meta, StoryObj } from "@storybook/react"
import { Results } from "../../common/components/results"
import initialState from "./state.json"

const meta: Meta<typeof Results> = {
  title: "Results",
  component: Results,
  parameters: {
    layout: "fullscreen",
  },
}

export default meta

type Story = StoryObj<typeof Results>

export const Default: Story = {
  args: {
    initialState,
    scoreId: "b0f593ef-b471-4ebb-89c0-ae1b65de1d64",
  },
}