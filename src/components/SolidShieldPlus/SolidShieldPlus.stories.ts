import type { Meta, StoryObj } from "@storybook/react";
import { SolidShieldPlus } from ".";

const meta: Meta<typeof SolidShieldPlus> = {
  title: "Components/SolidShieldPlus",
  component: SolidShieldPlus,
};

export default meta;

type Story = StoryObj<typeof SolidShieldPlus>;

export const Default: Story = {
  args: {
    className: {},
    solidShieldPlus: "/static/img/solid-26-shield-plus.png",
  },
};
