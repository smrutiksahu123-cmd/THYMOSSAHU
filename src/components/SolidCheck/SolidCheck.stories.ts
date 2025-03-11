import type { Meta, StoryObj } from "@storybook/react";
import { SolidCheck } from ".";

const meta: Meta<typeof SolidCheck> = {
  title: "Components/SolidCheck",
  component: SolidCheck,
};

export default meta;

type Story = StoryObj<typeof SolidCheck>;

export const Default: Story = {
  args: {
    className: {},
    solidCheck: "/static/img/solid-05-check-square.png",
  },
};
