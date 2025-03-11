import type { Meta, StoryObj } from "@storybook/react";
import { LogoHorizontal } from ".";

const meta: Meta<typeof LogoHorizontal> = {
  title: "Components/LogoHorizontal",
  component: LogoHorizontal,
};

export default meta;

type Story = StoryObj<typeof LogoHorizontal>;

export const Default: Story = {
  args: {
    className: {},
    hasOsler: true,
    logomarkLogoPillowLogoPillowClassName: {},
    logomarkLogoPillowLogoPillowClassNameOverride: {},
    logomarkLogoPillowDivClassName: {},
    logomarkLogoPillowDivClassNameOverride: {},
    logomarkLogomarkClassName: {},
    oslerClassName: {},
    osler: "/static/img/osler-6.png",
  },
};
