import type { Meta, StoryObj } from "@storybook/react";
import { SolidLightBulb } from ".";

const meta: Meta<typeof SolidLightBulb> = {
  title: "Components/SolidLightBulb",
  component: SolidLightBulb,
};

export default meta;

type Story = StoryObj<typeof SolidLightBulb>;

export const Default: Story = {
  args: {
    className: {},
    solidLightBulb: "/static/img/solid-12-light-bulb.png",
  },
};
