import type { Meta, StoryObj } from "@storybook/react";
import { Group } from ".";

const meta: Meta<typeof Group> = {
  title: "Components/Group",
  component: Group,
};

export default meta;

type Story = StoryObj<typeof Group>;

export const Default: Story = {
  args: {
    className: "",
    overlapGroupClassName: "",
  },
};
