import type { Meta, StoryObj } from "@storybook/react";
import { SolidHeart } from ".";

const meta: Meta<typeof SolidHeart> = {
  title: "Components/SolidHeart",
  component: SolidHeart,
};

export default meta;

type Story = StoryObj<typeof SolidHeart>;

export const Default: Story = {
  args: {
    className: "",
    solidHeart: "/img/solid-15-heart.png",
  },
};
