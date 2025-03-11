import type { Meta, StoryObj } from "@storybook/react";
import { Monotone } from ".";

const meta: Meta<typeof Monotone> = {
  title: "Components/Monotone",
  component: Monotone,
};

export default meta;

type Story = StoryObj<typeof Monotone>;

export const Default: Story = {
  args: {
    className: {},
    monotone: "/static/img/monotone-08-processor.png",
  },
};
