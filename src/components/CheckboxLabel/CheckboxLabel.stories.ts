import type { Meta, StoryObj } from "@storybook/react";
import { CheckboxLabel } from ".";

const meta: Meta<typeof CheckboxLabel> = {
  title: "Components/CheckboxLabel",
  component: CheckboxLabel,

  argTypes: {
    size: {
      options: ["md", "lg", "sm"],
      control: { type: "select" },
    },
    state: {
      options: ["disabled", "hover", "default"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof CheckboxLabel>;

export const Default: Story = {
  args: {
    size: "md",
    isChecked: true,
    state: "disabled",
    isIndeterminate: true,
    className: "",
    textClassName: "",
    text: "I Am Osler",
  },
};
