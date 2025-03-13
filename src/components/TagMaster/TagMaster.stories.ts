import type { Meta, StoryObj } from "@storybook/react";
import { TagMaster } from ".";

const meta: Meta<typeof TagMaster> = {
  title: "Components/TagMaster",
  component: TagMaster,

  argTypes: {
    size: {
      options: ["sm", "xs", "lg", "two-xl", "xl", "md"],
      control: { type: "select" },
    },
    style: {
      options: ["primary", "outlined", "subtle"],
      control: { type: "select" },
    },
    type: {
      options: [
        "text-icon-left",
        "text-icon-both",
        "text-only",
        "text-icon-right",
      ],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof TagMaster>;

export const Default: Story = {
  args: {
    size: "sm",
    style: "primary",
    type: "text-icon-left",
    className: "",
    pricingClassName: "",
    text: "Category",
  },
};
