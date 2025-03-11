import type { Meta, StoryObj } from "@storybook/react";
import { ThymosWhite } from ".";

const meta: Meta<typeof ThymosWhite> = {
  title: "Components/ThymosWhite",
  component: ThymosWhite,
};

export default meta;

type Story = StoryObj<typeof ThymosWhite>;

export const Default: Story = {
  args: {
    className: {},
  },
};
