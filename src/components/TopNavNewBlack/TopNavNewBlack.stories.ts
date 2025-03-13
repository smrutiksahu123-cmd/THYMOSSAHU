import type { Meta, StoryObj } from "@storybook/react";
import { TopNavNewBlack } from ".";

const meta: Meta<typeof TopNavNewBlack> = {
  title: "Components/TopNavNewBlack",
  component: TopNavNewBlack,

  argTypes: {
    style: {
      options: ["two", "three", "one"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof TopNavNewBlack>;

export const Default: Story = {
  args: {
    style: "two",
    isMobile: true,
    className: "",
  },
};
