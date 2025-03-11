import type { Meta, StoryObj } from "@storybook/react";
import { MonotoneChevron } from ".";

const meta: Meta<typeof MonotoneChevron> = {
  title: "Components/MonotoneChevron",
  component: MonotoneChevron,
};

export default meta;

type Story = StoryObj<typeof MonotoneChevron>;

export const Default: Story = {
  args: {
    className: {},
    monotoneChevron: "/static/img/monotone-18-chevron-double-down-sm.png",
  },
};
