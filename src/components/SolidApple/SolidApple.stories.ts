import type { Meta, StoryObj } from "@storybook/react";
import { SolidApple } from ".";

const meta: Meta<typeof SolidApple> = {
  title: "Components/SolidApple",
  component: SolidApple,
};

export default meta;

type Story = StoryObj<typeof SolidApple>;

export const Default: Story = {
  args: {
    className: {},
    subtractClassName: {},
    subtract: "/static/img/subtract-1.png",
  },
};
