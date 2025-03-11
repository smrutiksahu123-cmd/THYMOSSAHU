import type { Meta, StoryObj } from "@storybook/react";
import { FooterMain } from ".";

const meta: Meta<typeof FooterMain> = {
  title: "Components/FooterMain",
  component: FooterMain,

  argTypes: {
    style: {
      options: ["two", "three", "one"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof FooterMain>;

export const Default: Story = {
  args: {
    isMobile: true,
    style: "two",
    className: {},
    overlapGroupClassName: {},
    rowClassName: {},
    ourMissionIsToClassName: {},
    text: "Our mission is to revolutionize telehealth &amp; telemedicine industry with the power of personalized AI.",
    rowClassNameOverride: {},
    divClassName: {},
    socialMediaIconsCompanyFacebook: "/static/img/social-media-icons-2.png",
    buttonTypePrimarySizeXlClassName: {},
    buttonTypePrimarySizeXlClassNameOverride: {},
  },
};
