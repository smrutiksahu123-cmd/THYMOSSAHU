import type { Meta, StoryObj } from "@storybook/react";
import { SolidMobileWrapper } from ".";

const meta: Meta<typeof SolidMobileWrapper> = {
  title: "Components/SolidMobileWrapper",
  component: SolidMobileWrapper,
};

export default meta;

type Story = StoryObj<typeof SolidMobileWrapper>;

export const Default: Story = {
  args: {
    className: {},
    solidMobile: "/static/img/solid-38-mobile-check.png",
  },
};
