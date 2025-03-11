import type { Meta, StoryObj } from "@storybook/react";
import { SolidStethoscope } from ".";

const meta: Meta<typeof SolidStethoscope> = {
  title: "Components/SolidStethoscope",
  component: SolidStethoscope,
};

export default meta;

type Story = StoryObj<typeof SolidStethoscope>;

export const Default: Story = {
  args: {
    className: {},
    solidStethoscope: "/static/img/solid-35-stethoscope-36.png",
  },
};
