import type { Meta, StoryObj } from "@storybook/react";
import { HomeHealthMetrics } from ".";

const meta: Meta<typeof HomeHealthMetrics> = {
  title: "Components/HomeHealthMetrics",
  component: HomeHealthMetrics,

  argTypes: {
    type: {
      options: ["hydration", "heart-rate", "steps", "nutrition"],
      control: { type: "select" },
    },
  },
};

export default meta;

type Story = StoryObj<typeof HomeHealthMetrics>;

export const Default: Story = {
  args: {
    type: "hydration",
    className: {},
    solidHeartSolidHeart: "/static/img/monotone-chevron-left.png",
    imageContainer: "/static/img/image-container.png",
    divClassName: {},
    text: "Nutrition",
    solidAppleSubtract: "/static/img/subtract.png",
    infoClassName: {},
    divClassNameOverride: {},
    text1: "1,575",
    divClassName1: {},
    text2: "mcg",
    rectangleRectangleClassName: {},
    rectangleRectangleClassNameOverride: {},
    rectangleDivClassName: {},
    rectangleDivClassNameOverride: {},
    rectangleRectangleClassName1: {},
    rectangleRectangleClassName2: {},
    rectangleRectangleClassName3: {},
    rectangleRectangleClassName4: {},
    rectangleRectangleClassName5: {},
    rectangleRectangleClassName6: {},
    rectangleRectangleClassName7: {},
    rectangleRectangleClassName8: {},
    rectangleRectangleClassName9: {},
    rectangleRectangleClassName10: {},
    rectangleRectangleClassName11: {},
    rectangleRectangleClassName12: {},
    rectangleRectangleClassName13: {},
    rectangleRectangleClassName14: {},
    rectangleRectangleClassName15: {},
    rectangleRectangleClassName16: {},
    rectangleRectangleClassName17: {},
    rectangleRectangleClassName18: {},
    rectangleRectangleClassName19: {},
    rectangleRectangleClassName20: {},
    rectangleRectangleClassName21: {},
    rectangleRectangleClassName22: {},
    rectangleRectangleClassName23: {},
    rectangleRectangleClassName24: {},
  },
};
