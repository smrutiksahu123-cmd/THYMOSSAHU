import type { Meta, StoryObj } from "@storybook/react";
import { SocialMediaIcons } from ".";

const meta: Meta<typeof SocialMediaIcons> = {
  title: "Components/SocialMediaIcons",
  component: SocialMediaIcons,

  argTypes: {
    company: {
      options: [
        "twitch",
        "facebook",
        "telegram",
        "twitter",
        "behance",
        "snapchat",
        "microsoft",
        "linkedin",
        "github",
        "pinterest",
        "whatsapp",
        "dribbble",
        "npm",
        "youtube",
        "google",
        "dev",
        "apple",
        "mastodon",
        "letterboxd",
        "messenger",
        "kult",
        "figma",
        "tiktok",
        "amazon",
        "instagram",
        "discord",
        "gitlab",
        "glassdoor",
      ],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof SocialMediaIcons>;

export const Default: Story = {
  args: {
    company: "twitch",
    companyFacebookClassName: {},
    companyInstagram: "/static/img/company-instagram.png",
    companyLinkedin: "/static/img/company-linkedin.png",
    companyFacebook: "/static/img/company-facebook.png",
    companyYoutube: "/static/img/company-youtube.png",
  },
};
