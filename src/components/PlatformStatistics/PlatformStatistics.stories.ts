import type { Meta, StoryObj } from "@storybook/react";
import { PlatformStatistics } from ".";

const meta: Meta<typeof PlatformStatistics> = {
  title: "Components/PlatformStatistics",
  component: PlatformStatistics,
};

export default meta;

type Story = StoryObj<typeof PlatformStatistics>;

export const Default: Story = {
  args: {
    isMobile: true,
    className: "",
    text: "99,5",
    text1: "%",
    text2: "Diagnosis Accuracy",
  },
};
