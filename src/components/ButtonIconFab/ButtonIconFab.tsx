/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { SolidArrowRight } from "../SolidArrowRight";
import "./style.css";

interface Props {
  size: "two-xs" | "xl" | "xs" | "lg" | "two-xl" | "sm" | "md";
  style: "destructive" | "no-fill" | "secondary" | "primary" | "outlined";
  className?: string | string[];
  override?: React.JSX.Element;
}

export const ButtonIconFab = ({
  size,
  style,
  className,
  override = (
    <SolidArrowRight
      className="solid-arrow-right-sm"
      solidArrowRight="/img/solid-arrow-right-sm-3.png"
    />
  ),
}: Props): React.JSX.Element => {
  return (
    <div className={`button-icon-FAB ${size} ${style} ${className}`}>
      {override}
    </div>
  );
};

ButtonIconFab.propTypes = {
  size: PropTypes.oneOf(["two-xs", "xl", "xs", "lg", "two-xl", "sm", "md"]),
  style: PropTypes.oneOf([
    "destructive",
    "no-fill",
    "secondary",
    "primary",
    "outlined",
  ]),
};
