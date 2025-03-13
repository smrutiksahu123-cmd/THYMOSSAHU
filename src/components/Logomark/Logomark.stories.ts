import type { Meta, StoryObj } from "@storybook/react";
import { Logomark } from ".";

const meta: Meta<typeof Logomark> = {
  title: "Components/Logomark",
  component: Logomark,
};

export default meta;

type Story = StoryObj<typeof Logomark>;

export const Default: Story = {
  args: {
    className: "",
    logoPillowLogoPillowClassName: "",
    logoPillowLogoPillowClassNameOverride: "",
    visible: true,
    visible1: true,
    logoPillowDivClassName: "",
    logoPillowDivClassNameOverride: "",
  },
};
