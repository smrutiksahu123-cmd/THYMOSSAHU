import type { Meta, StoryObj } from "@storybook/react";
import { SolidHeartbeat } from ".";

const meta: Meta<typeof SolidHeartbeat> = {
  title: "Components/SolidHeartbeat",
  component: SolidHeartbeat,
};

export default meta;

type Story = StoryObj<typeof SolidHeartbeat>;

export const Default: Story = {
  args: {
    className: {},
    solidHeartbeat: "/static/img/solid-79-heartbeat.png",
  },
};
