import type { Meta, StoryObj } from "@storybook/react";
import { HomeOurServices } from ".";

const meta: Meta<typeof HomeOurServices> = {
  title: "Components/HomeOurServices",
  component: HomeOurServices,
};

export default meta;

type Story = StoryObj<typeof HomeOurServices>;

export const Default: Story = {
  args: {
    isMobile: true,
    className: "",
    text: "Intelligent Virtual Consultations",
    text1: "Our telehealth services provide convenient access to healthcare",
    text2: "01",
    buttonIconFabClassName: "",
  },
};
