import type { Meta, StoryObj } from "@storybook/react";
import { SolidArrowRight } from ".";

const meta: Meta<typeof SolidArrowRight> = {
  title: "Components/SolidArrowRight",
  component: SolidArrowRight,
};

export default meta;

type Story = StoryObj<typeof SolidArrowRight>;

export const Default: Story = {
  args: {
    className: {},
    solidArrowRight: "/static/img/solid-04-arrow-right-sm.png",
  },
};
