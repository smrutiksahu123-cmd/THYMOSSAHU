import type { Meta, StoryObj } from "@storybook/react";
import { HomepageBenefits } from ".";

const meta: Meta<typeof HomepageBenefits> = {
  title: "Components/HomepageBenefits",
  component: HomepageBenefits,
};

export default meta;

type Story = StoryObj<typeof HomepageBenefits>;

export const Default: Story = {
  args: {
    isMobile: true,
    className: {},
    text: "Cutting-Edge AI Technology",
    text1:
      "Osler harnesses the power of advanced artificial intelligence to revolutionize healthcare",
    buttonIconFabSizeStyleClassName: {},
  },
};
