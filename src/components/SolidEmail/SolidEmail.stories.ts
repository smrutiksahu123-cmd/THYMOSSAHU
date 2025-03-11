import type { Meta, StoryObj } from "@storybook/react";
import { SolidEmail } from ".";

const meta: Meta<typeof SolidEmail> = {
  title: "Components/SolidEmail",
  component: SolidEmail,
};

export default meta;

type Story = StoryObj<typeof SolidEmail>;

export const Default: Story = {
  args: {
    className: {},
    solidEmail: "/static/img/solid-34-email.png",
  },
};
