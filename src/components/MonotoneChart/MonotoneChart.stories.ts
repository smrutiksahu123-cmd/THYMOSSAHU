import type { Meta, StoryObj } from "@storybook/react";
import { MonotoneChart } from ".";

const meta: Meta<typeof MonotoneChart> = {
  title: "Components/MonotoneChart",
  component: MonotoneChart,
};

export default meta;

type Story = StoryObj<typeof MonotoneChart>;

export const Default: Story = {
  args: {
    className: {},
    monotoneChart: "/static/img/monotone-13-chart-mix.png",
  },
};
