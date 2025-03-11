import type { Meta, StoryObj } from "@storybook/react";
import { MonotoneUser } from ".";

const meta: Meta<typeof MonotoneUser> = {
  title: "Components/MonotoneUser",
  component: MonotoneUser,
};

export default meta;

type Story = StoryObj<typeof MonotoneUser>;

export const Default: Story = {
  args: {
    className: {},
    monotoneUser: "/static/img/monotone-13-user.png",
  },
};
