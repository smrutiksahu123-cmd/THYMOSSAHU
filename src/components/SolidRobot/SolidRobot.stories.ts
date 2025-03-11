import type { Meta, StoryObj } from "@storybook/react";
import { SolidRobot } from ".";

const meta: Meta<typeof SolidRobot> = {
  title: "Components/SolidRobot",
  component: SolidRobot,
};

export default meta;

type Story = StoryObj<typeof SolidRobot>;

export const Default: Story = {
  args: {
    className: {},
    solidRobot: "/static/img/solid-05-robot.png",
  },
};
