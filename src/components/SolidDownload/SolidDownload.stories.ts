import type { Meta, StoryObj } from "@storybook/react";
import { SolidDownload } from ".";

const meta: Meta<typeof SolidDownload> = {
  title: "Components/SolidDownload",
  component: SolidDownload,
};

export default meta;

type Story = StoryObj<typeof SolidDownload>;

export const Default: Story = {
  args: {
    className: {},
    solidDownload: "/static/img/solid-53-download.png",
  },
};
