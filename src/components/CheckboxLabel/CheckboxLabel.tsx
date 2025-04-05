/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import { Checkbox } from "../Checkbox";
import "./style.css";
import React from "react";

interface Props {
  size: "md" | "lg" | "sm";
  isChecked: boolean;
  state: "disabled" | "hover" | "default";
  isIndeterminate: boolean;
  className?: string | string[];
  textClassName?: string | string[];
  text: string;
}

export const CheckboxLabel = ({
  size,
  isChecked,
  state,
  isIndeterminate,
  className,
  textClassName,
  text = "I Am Osler",
}: Props): React.JSX.Element => {
  return (
    <div className={`checkbox-label ${className}`}>
      <Checkbox
        isChecked={isChecked ? true : undefined}
        isIndeterminate={isIndeterminate ? true : undefined}
        size={size === "md" ? "md" : size === "lg" ? "lg" : "sm"}
        state={
          state === "hover"
            ? "hover"
            : state === "disabled"
              ? "disabled"
              : "default"
        }
      />
      <div className={`text-10 size-0-${size} ${textClassName}`}>{text}</div>
    </div>
  );
};

CheckboxLabel.propTypes = {
  size: PropTypes.oneOf(["md", "lg", "sm"]),
  isChecked: PropTypes.bool,
  state: PropTypes.oneOf(["disabled", "hover", "default"]),
  isIndeterminate: PropTypes.bool,
  text: PropTypes.string,
};
