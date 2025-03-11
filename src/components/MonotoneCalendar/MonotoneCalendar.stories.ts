import type { Meta, StoryObj } from "@storybook/react";
import { MonotoneCalendar } from ".";

const meta: Meta<typeof MonotoneCalendar> = {
  title: "Components/MonotoneCalendar",
  component: MonotoneCalendar,
};

export default meta;

type Story = StoryObj<typeof MonotoneCalendar>;

export const Default: Story = {
  args: {
    className: {},
    monotoneCalendar: "/static/img/monotone-29-calendar.png",
  },
};
