import type { Meta, StoryObj } from "@storybook/react";
import { SolidDrug } from ".";

const meta: Meta<typeof SolidDrug> = {
  title: "Components/SolidDrug",
  component: SolidDrug,
};

export default meta;

type Story = StoryObj<typeof SolidDrug>;

export const Default: Story = {
  args: {
    className: {},
    solidDrug: "/static/img/solid-71-drug-container.png",
  },
};
