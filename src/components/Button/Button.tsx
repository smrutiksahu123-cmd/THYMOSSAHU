/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import * as React from "react";
import { SolidArrowRight } from "../SolidArrowRight";
import "./style.css";

interface Props {
  type: "destructive" | "secondary" | "primary" | "link" | "outlined";
  size: "xl" | "xs" | "lg" | "sm" | "md";
  isIcon: boolean;
  isDisabled: boolean;
  className?: string | string[];
  text: string;
  override?: React.JSX.Element;
  textClassName?: string | string[];
  onClick?: () => void; 
}

export const Button = ({
  type,
  size,
  isIcon,
  isDisabled,
  className,
  text = "Get In Touch",
  override = (
    <SolidArrowRight
      className="solid-04-arrow-right-sm"
      solidArrowRight="/img/solid-arrow-right-sm-3.png"
    />
  ),
  textClassName,
  onClick,
}: Props): React.JSX.Element => {
  return (
    <button
      className={`button type-${type} size-${size} is-disabled-${isDisabled} is-icon-${isIcon} ${className}`}
      onClick={onClick}
    >
      <div className="content">
        {isIcon && (
          <>
            <div className={`text ${textClassName}`}>{text}</div>

            {override}
          </>
        )}

        {!isIcon && <>{text}</>}
      </div>
    </button>
  );
};

Button.propTypes = {
  type: PropTypes.oneOf([
    "destructive",
    "secondary",
    "primary",
    "link",
    "outlined",
  ]),
  size: PropTypes.oneOf(["xl", "xs", "lg", "sm", "md"]),
  isIcon: PropTypes.bool,
  isDisabled: PropTypes.bool,
  text: PropTypes.string,
};
