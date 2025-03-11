import type { Meta, StoryObj } from "@storybook/react";
import { SolidUserPlus } from ".";

const meta: Meta<typeof SolidUserPlus> = {
  title: "Components/SolidUserPlus",
  component: SolidUserPlus,
};

export default meta;

type Story = StoryObj<typeof SolidUserPlus>;

export const Default: Story = {
  args: {
    className: {},
    solidUserPlus: "/static/img/solid-41-user-plus-health.png",
  },
};
