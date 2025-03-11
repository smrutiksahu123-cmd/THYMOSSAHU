import type { Meta, StoryObj } from "@storybook/react";
import { SolidMenu } from ".";

const meta: Meta<typeof SolidMenu> = {
  title: "Components/SolidMenu",
  component: SolidMenu,
};

export default meta;

type Story = StoryObj<typeof SolidMenu>;

export const Default: Story = {
  args: {
    className: {},
    solidMenu: "/static/img/solid-22-menu.png",
  },
};
