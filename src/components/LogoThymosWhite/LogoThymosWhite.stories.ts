import type { Meta, StoryObj } from "@storybook/react";
import { LogoThymosWhite } from ".";

const meta: Meta<typeof LogoThymosWhite> = {
  title: "Components/LogoThymosWhite",
  component: LogoThymosWhite,
};

export default meta;

type Story = StoryObj<typeof LogoThymosWhite>;

export const Default: Story = {
  args: {
    className: {},
  },
};
