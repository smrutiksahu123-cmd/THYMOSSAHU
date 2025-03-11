import type { Meta, StoryObj } from "@storybook/react";
import { Screen } from ".";

const meta: Meta<typeof Screen> = {
  title: "Components/Screen",
  component: Screen,
};

export default meta;

type Story = StoryObj<typeof Screen>;

export const Default: Story = {
  args: {
    className: {},
    screen: "/static/img/screen.png",
  },
};
