import type { Meta, StoryObj } from "@storybook/react";
import { SolidMobile } from ".";

const meta: Meta<typeof SolidMobile> = {
  title: "Components/SolidMobile",
  component: SolidMobile,
};

export default meta;

type Story = StoryObj<typeof SolidMobile>;

export const Default: Story = {
  args: {
    className: {},
    solidMobile: "/static/img/solid-25-mobile-phone.png",
  },
};
