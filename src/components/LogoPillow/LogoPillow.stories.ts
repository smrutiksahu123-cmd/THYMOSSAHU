import type { Meta, StoryObj } from "@storybook/react";
import { LogoPillow } from ".";

const meta: Meta<typeof LogoPillow> = {
  title: "Components/LogoPillow",
  component: LogoPillow,
};

export default meta;

type Story = StoryObj<typeof LogoPillow>;

export const Default: Story = {
  args: {
    className: {},
  },
};
