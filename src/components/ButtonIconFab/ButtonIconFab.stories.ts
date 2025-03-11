import type { Meta, StoryObj } from "@storybook/react";
import { ButtonIconFab } from ".";

const meta: Meta<typeof ButtonIconFab> = {
  title: "Components/ButtonIconFab",
  component: ButtonIconFab,

  argTypes: {
    size: {
      options: ["two-xs", "xl", "xs", "lg", "two-xl", "sm", "md"],
      control: { type: "select" },
    },
    style: {
      options: ["destructive", "no-fill", "secondary", "primary", "outlined"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof ButtonIconFab>;

export const Default: Story = {
  args: {
    size: "two-xs",
    style: "destructive",
    className: {},
  },
};
