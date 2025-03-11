import type { Meta, StoryObj } from "@storybook/react";
import { MonotoneArrow } from ".";

const meta: Meta<typeof MonotoneArrow> = {
  title: "Components/MonotoneArrow",
  component: MonotoneArrow,
};

export default meta;

type Story = StoryObj<typeof MonotoneArrow>;

export const Default: Story = {
  args: {
    className: {},
    monotoneArrow: "/static/img/solid-04-arrow-right-sm.png",
  },
};
