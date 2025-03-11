import type { Meta, StoryObj } from "@storybook/react";
import { SolidFolderPlus } from ".";

const meta: Meta<typeof SolidFolderPlus> = {
  title: "Components/SolidFolderPlus",
  component: SolidFolderPlus,
};

export default meta;

type Story = StoryObj<typeof SolidFolderPlus>;

export const Default: Story = {
  args: {
    className: {},
    solidFolderPlus: "/static/img/solid-56-folder-plus-health.png",
  },
};
