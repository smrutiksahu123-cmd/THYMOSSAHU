import type { Meta, StoryObj } from "@storybook/react";
import { SolidCurrency } from ".";

const meta: Meta<typeof SolidCurrency> = {
  title: "Components/SolidCurrency",
  component: SolidCurrency,
};

export default meta;

type Story = StoryObj<typeof SolidCurrency>;

export const Default: Story = {
  args: {
    className: {},
    solidCurrency: "/static/img/solid-67-currency-dollar.png",
  },
};
