import type { Meta, StoryObj } from "@storybook/react";
import { InputText } from ".";

const meta: Meta<typeof InputText> = {
  title: "Components/InputText",
  component: InputText,

  argTypes: {
    icon: {
      options: ["none", "start-end", "end", "start"],
      control: { type: "select" },
    },
    state: {
      options: ["destructive", "disabled", "active", "default"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof InputText>;

export const Default: Story = {
  args: {
    label: true,
    icon: "none",
    state: "destructive",
    className: "",
    text: "Email Address",
    contentClassName: "",
    text1: "Enter your email...",
    monotoneEmailColor: "#313A34",
    textClassName: "",
  },
};
