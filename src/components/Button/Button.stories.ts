import type { Meta, StoryObj } from "@storybook/react";
import { Button } from ".";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,

  argTypes: {
    type: {
      options: ["destructive", "secondary", "primary", "link", "outlined"],
      control: { type: "select" },
    },
    size: {
      options: ["xl", "xs", "lg", "sm", "md"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    type: "destructive",
    size: "xl",
    isIcon: true,
    isDisabled: true,
    className: "",
    text: "Get In Touch",
    textClassName: "",
  },
};
