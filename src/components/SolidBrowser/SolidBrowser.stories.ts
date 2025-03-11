import type { Meta, StoryObj } from "@storybook/react";
import { SolidBrowser } from ".";

const meta: Meta<typeof SolidBrowser> = {
  title: "Components/SolidBrowser",
  component: SolidBrowser,
};

export default meta;

type Story = StoryObj<typeof SolidBrowser>;

export const Default: Story = {
  args: {
    className: {},
    solidBrowser: "/static/img/solid-33-browser-user.png",
  },
};
