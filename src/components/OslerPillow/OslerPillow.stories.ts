import type { Meta, StoryObj } from "@storybook/react";
import { OslerPillow } from ".";

const meta: Meta<typeof OslerPillow> = {
  title: "Components/OslerPillow",
  component: OslerPillow,

  argTypes: {
    size: {
      options: ["two-xs", "xl", "xs", "lg", "three-xs", "sm", "md"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof OslerPillow>;

export const Default: Story = {
  args: {
    size: "two-xs",
    className: {},
  },
};
