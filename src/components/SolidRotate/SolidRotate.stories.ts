import type { Meta, StoryObj } from "@storybook/react";
import { SolidRotate } from ".";

const meta: Meta<typeof SolidRotate> = {
  title: "Components/SolidRotate",
  component: SolidRotate,
};

export default meta;

type Story = StoryObj<typeof SolidRotate>;

export const Default: Story = {
  args: {
    className: "",
    solidRotate: "/img/solid-37-rotate-right.png",
  },
};
